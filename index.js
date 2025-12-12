import qs from 'query-string'

function safeParse(query, options) {
    try {
        return qs.parse(query, options);
    } catch (error) {
        console.error('解析失败:', error.message);
        return {};  // 返回空对象作为降级方案
    }
}


let data = {
    name: '张三',
    age: 18,
    sex: '男'
}

console.log(qs.parse("age=18&name=张三&sex=男",{
    parseNumbers: true,
    strict: true,
    types:{
        age: Number
    }
}))

// 复杂的查询字符串处理
const complexQuery = 'users[]=Alice&users[]=Bob&scores=85,92,78&flags=true,false,true';

const parsed = qs.parse(complexQuery, {
    arrayFormat: 'bracket',
    parseNumbers: true,
    parseBooleans: true,
    types: {
        'users': 'string[]',
        'scores': 'number[]',
        'flags': 'boolean[]'
    }}
);

// 自定义验证函数
const result = qs.parse('user=john&score=95', {
    types: {
        user: 'string',
        score: value => {
            const num = Number(value);
            if (num < 0 || num > 100) {
                throw new Error('分数必须在0-100之间');
            }
            return num;
        }
    }
});

// 使用types选项明确指定类型
const result = qs.parse('scores=90,85,78', {
    arrayFormat: 'comma',
    types: {
        scores: 'number[]'
    }
});
// 正确结果：scores: [90, 85, 78]


// 正确：使用严格URI编码
const goodString = qs.stringify({
    name: 'John',
    age: 25,
    city: 'New York'
}, {
    strict: true,
    encode: true
});