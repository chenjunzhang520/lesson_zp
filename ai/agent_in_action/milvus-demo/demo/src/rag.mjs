import 'dotenv/config'
import {
    MilvusClient,
    MetricType,
} from '@zilliz/milvus2-sdk-node'
import {
    OpenAIEmbeddings,
    ChatOpenAI
} from '@langchain/openai'

const ADDRESS = process.env.MILVUS_ADDRESS
const TOKEN = process.env.MILVUS_TOKEN
const COLLECTION_NAME = 'ai_dairy'
const VECTOR_DIM = 1024

const embeddings = new OpenAIEmbeddings({
    model: process.env.EMBEDDINGS_MODEL,
    apiKey: process.env.OPENAI_API_KEY,
    configuration: {
        baseURL: process.env.OPENAI_BASE_URL,
    },
    dimension: VECTOR_DIM,
})

const model = new ChatOpenAI({
    temperature: 0.1,
    model: process.env.MODEL_NAME,
    apiKey: process.env.OPENAI_API_KEY,
    configuration: {
        baseURL: process.env.OPENAI_BASE_URL,
    }
})

const client = new MilvusClient({
    address: ADDRESS,
    token: TOKEN,
})

const getEmbedding = async (text) => {
    const result = await embeddings.embedQuery(text);
    return result;
}

async function retreverRelevantDiaries(question, k = 2) {
    try {
        const queryVector = await getEmbedding(question);
        const searchResult = await client.search({
            collection_name: COLLECTION_NAME,
            vector: queryVector,
            limit: k,
            metric_type: MetricType.COSINE,
            output_fields: ['id', 'content', 'data', 'mood', 'tags']
        })
        return searchResult.results;

    } catch (err) {
        console.error('检索日记时出错:', err.message);
        console.error(err.stack);
        return [];
    }
}

async function answerDiaryQuestion(question, k = 2) {
    try {
        console.log('='.repeat(80));
        console.log(`问题：${question}`);
        console.log('='.repeat(80));

        console.log('检索模块检索日记...')
        const retrieverDiaries = await retreverRelevantDiaries(question, k);
        if (retrieverDiaries.length === 0) {
            console.log('未找到相关日记')
            return;
        }

        console.log(`找到 ${retrieverDiaries.length} 篇相关日记:`);
        retrieverDiaries.forEach((diary, i) => {
            console.log(`日记${i + 1} 相似度: ${diary.score.toFixed(4)}`)
            console.log(`内容: ${diary.content}`)
            console.log('---')
        })

        const content = retrieverDiaries.map((diary, i) => `
            [日记 ${i + 1}]
            [日期 ${diary.data}]
            心情: ${diary.mood}
            标签: ${diary.tags?.join(',')}
            内容: ${diary.content}
        `).join('\n\n---\n\n');

        const prompt = `你是一个温暖贴心的AI日记助手，基于用户的日记内容来回答问题。
            用亲切自然的语言，请根据以下日记内容回答问题：

            ${content}

            用户问题: ${question}

            回答要求:
            1. 如果日记中有相关信息，请结合日记内容，给出详细温软的内容
            2. 可以总结多篇日记的内容，找出共同点或趋势
            3. 如果日记中没有相关日记，请温和告知用户
            4. 用第二人称'你'来称呼日记的作者
            5. 回答要有同理心，让用户感到被理解和关心

            AI助手的回答：
            `

        console.log('AI正在思考回答...')
        const response = await model.invoke(prompt)
        console.log('='.repeat(80))
        console.log('AI回答：')
        console.log(response.content)
        console.log('='.repeat(80))

    } catch (err) {
        console.error('回答问题时出错:', err.message);
        console.error(err.stack);
    }
}

async function main() {
    try {
        console.log('连接到Milvus...')

        const checkHealth = await client.checkHealth()
        if (!checkHealth.isHealthy) {
            console.error('连接失败:', checkHealth.reasons)
            return
        }
        console.log('连接成功')

        console.log('加载集合...')
        await client.loadCollection({
            collection_name: COLLECTION_NAME,
        })
        console.log('集合加载完成')

        await answerDiaryQuestion('我最近做了什么让我感到快乐的事', 2)

    } catch (err) {
        console.error('main 执行出错:', err.message);
        console.error(err.stack);
    }
}

main()