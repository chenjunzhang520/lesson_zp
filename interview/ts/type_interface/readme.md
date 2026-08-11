# TS 必考题之 type & interface 的区别
- interface 的开发用法
- 共同点
  interface 和 type 都可以描述**对象**的结构
  用于函数参数、返回值
  给对象、变量做类型约束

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

## 区别
- 继承
  interface extends   type &
- 接口属性可以分头多次约束，可以合并
  type 不可以重复声明
- 能否表示非对象类型
  type 简单数据类型别名(联合类型、元组类型...)
- 函数类型的区别
  都可以表达，有些区别，type更方便
