# webgpu-deepseek
## huggingface 
AI 圈最火的开源模型社区， 各个厂商把AI模型发布到这里。
modelscope

transform.js  
web 访问  id 远程下载， 访问， 并执行nlp 任务。
场景 

deepseek deepseek-r1-distill-qwen 1.5B 文件上传（GB） -> huggingface
-> transform.js -> load -> web 下载到浏览器本地(慢)-> 浏览器缓存
-> webgpu(新特性，兼容性)-> nlp 任务 

## 安装依赖
- @huggingface/transformers 
  js 版本的transformers 库， 用于加载模型， 执行推理。
- "marked": "^15.0.5",
  aigc 返回的是markdown 格式文本， 有利于在文本中表示一定的格式，比如代码， 加粗， 引用等等。
  显示到页面前需要把md 格式转换成html格式， 才能在浏览器中显示。

  更简洁 
  # <h1></h1>