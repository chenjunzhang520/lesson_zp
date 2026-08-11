interface User {
    name: string;
    age: number;
    avatarUrl: string;
}
type Usertype = {
    name: string;
    age: number;
    avatarUrl: string;
}

const u1:User = {
    name:'张三',
    age:18,
    avatarUrl:'/avatar.png',
}
const u2:Usertype = {
    name:'李四',
    age:20,
    avatarUrl:'/avatar.png',
}

interface Person {
    name: string;
}
// 不从0开始， 继承Person
interface Employee extends Person {
    job: string;
}
// 类型别名
type PersonType = { name: string }
type EmployeeType = PersonType & { job: string }
const e1:Employee = { name: '张三', job: '前端开发' }
const e2:EmployeeType = { name: '李四', job: '后端开发' }

