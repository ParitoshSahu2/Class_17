
// XHR
// console.log("Data")

//api calling useign xhr
// function callData(method, url) {
//     const xhr = new XMLHttpRequest();
//     xhr.responseType = "json";
//     xhr.open(method, url);
//     xhr.send();
//     xhr.onload = () => {
//         console.log("xhr", xhr.response)
//     }
// }
// callData("GET", "https://jsonplaceholder.typicode.com/posts ")


/*--------------------------------------------------------------------------------------------------------------------------------------------*/
// const  xhrobj = new XMLHttpRequest()
// debugger
// console.log(xhrobj)
// xhrobj.open("GET","https://jsonplaceholder.typicode.com/todos/1")
// xhrobj.open("GET","https://httpbin.org/get")
// console.log(xhrobj.response)
// xhrobj.send()

// const xhrobj = new XMLHttpRequest()
// xhrobj.responseType ='json'


// xhrobj.open("GET","https://jsonplaceholder.typicode.com/todos/1")
// xhrobj.open("GET", "https://jsonplaceholder.typicode.com/todos/1")
// xhrobj.send()
// console.log(xhrobj.response)
// console.log(xhrobj)
// setTimeout(() => {
//     console.log(xhrobj)
//     console.log(xhrobj.response)
// }
//     , 6000)




// function callApiViaXHR(MethodType, RequestURL, callback) {
//     try {
//         const xhrobj = new XMLHttpRequest()
//         xhrobj.responseType = 'json'
//         xhrobj.open(MethodType, RequestURL)
//         console.log(xhrobj)

//         xhrobj.send();
//         xhrobj.onload = () => {
//             callback(xhrobj.response);
//         }

//     }
//     catch (error) {
//         console.log("Getting error ", error)
//     }
// }
/*--------------------------------------------------------------------------------------------------------------------------------------------*/
//CALLBACK HELL USING XHR
/*
Callback hell (also known as the pyramid of doom) is a common problem in asynchronous programming—especially in JavaScript
where multiple nested callbacks make the code hard to read, debug, and maintain.

It usually happens when you need to perform a sequence of asynchronous operations,
 and each step depends on the result of the previous one. This leads to deeply nested code.
*/
//Example of callback hell

//ISSUE-> It becomes difficult to manage code due to horizantal scalling
/*-------------------------------------------------------------------------------------------------------------------------------------------------*/
// function callData(method, url, useDatainApi) {
//     const xhr = new XMLHttpRequest();
//     xhr.responseType = "json";
//     xhr.open(method, url);
//     xhr.send();
//     xhr.onload = () => {
//         // console.log("xhr", xhr.response)
//         useDatainApi(xhr.response)
//     }
// }
// callData("GET", "https://jsonplaceholder.typicode.com/posts ", (post) => {
//     console.log("post", post)
//     callData("GET", `https://jsonplaceholder.typicode.com/posts/${post[0].id}`, (post) => {
//         console.log("Single post", post)

//         callData("GET", `https://jsonplaceholder.typicode.com/posts/${post.id}/comments`, (post) => {
//             console.log("comments", post)

//             callData("GET", `https://jsonplaceholder.typicode.com/comments?postId=${post[0].id}`, (post) => {

//                 console.log("all post jo comment kee gai hai", post)


//             })
//         })
//     })

// })

/*-------------------------------------------------------------------------------------------------------------------------------------------------*/

// callApiViaXHR("GET", "https://jsonplaceholder.typicode.com/posts", (data) => {
//     console.log("Post-Data", data);
//     let id = data[0].id;
//     console.log("post id", id)
//     callApiViaXHR("GET", `https://jsonplaceholder.typicode.com/posts/${id}`, (data) => {
//         console.log("Single Post-Data", data);
//         callApiViaXHR("GET", `https://jsonplaceholder.typicode.com/posts/${id}/comments`, (data) => {
//             console.log("Comments", data);

//             callApiViaXHR("GET", `https://jsonplaceholder.typicode.com/posts/${id}/comments`, (data) => {
//                 console.log("Comments", data);

//             })

//         })
//     })
// })


/*-------------------------------------------------------------------------------------------------------------------------------------------------*/

/*
A Promise is an object in JavaScript that represents the eventual completion (or failure) of an asynchronous operation and its resulting value.
It gives a guarantee that some value will be returned in the future — either a resolved value or a reason for rejection.
It solved the problem of callback hell

States of a Promise
Pending – Initial state, neither fulfilled nor rejected.
Fulfilled – Operation completed successfully, returns a resolved value.
Rejected – Operation failed, returns a reason (usually an error).

Why Promises?
Promises were introduced to solve the problem of callback hell (nested callbacks that make code difficult to read, maintain, and debug).
They allow us to write asynchronous code in a more structured and cleaner way.
*/


// const promise = new Promise((reslove, reject) => {
//     const age = Math.floor((Math.random(0, 10) * 10));
//     console.log(age)
//     if (age >= 5)
//         reslove("Promise Done")

//     else
//         reject("Promise Rejected")


// });
// console.log("Promise ", promise)
// promise.then((op) => {
// console.log("Output of then method",`****${op}***`)
// }).catch((err)=>{console.log("Promise Status",err)});


//ek promise ko print karne me promise hee aata hai
// promise.then((op) => {
//     console.log("Output of then method", `****${op}***`)
// }).catch((err) => { console.log("Promise Status", err) }).then(i => console.log(i)).catch(err => console.log(err)).finally(() => {
//     console.log("This code run no matter your promise is resolve reject")
// })


// const pro = promise.then((op) => {
//     console.log("Output of then method", `****${op}***`)
    // return "done done done"
// }).catch((err) => {
//     console.log("Promise Status", err)
// })

// console.log(pro)
// pro.then(i => console.log(i))

/*-------------------------------------------------------------------------------------------------------------------------------------------------*/
//create a promise which gets resolved to when we click on a button and reject when we click on other button
//Interview Q   1
// const resolveBtn = document.getElementById("res");
// const rejectBtn = document.getElementById("rej");
// console.log(resolveBtn, rejectBtn)
// const promise = new Promise((reslove, reject) => {
//     resolveBtn.addEventListener('click', () => {
//         reslove("Promise Done");
//     })

//     rejectBtn.addEventListener('click', () => {
//         reject("Promise Rejected")
//     })
// });

// promise.then(i => console.log(i)).catch(err => console.log(err))

/*-------------------------------------------------------------------------------------------------------------------------------------------------*/
// Q.2 Make promise pending

// this is not correct way
// const promise1 = new Promise((reslove, reject) => {})
// console.log(promise1)


// Good way
// const promise1 = new Promise((reslove, reject) => {
//     const age = Math.floor((Math.random(0, 10) * 10));
//     setTimeout(() => {
//         if (age >= 5)
//             reslove("Promise Done")

//         else
//             reject("Promise Rejected")
//     }, 3000)
// })

// promise1.then(i => console.log(i)).catch(err => console.log(err))
// console.log(promise1)
// console.log(promise1)//pending
// setTimeout(() => {
//     console.log(promise1)

// }, 5000)//promise resolve/reject
/*-------------------------------------------------------------------------------------------------------------------------------------------------*/

//Fetch-> this is new  way of calling the api
/*-------------------------------------------------------------------------------------------------------------------------------------------------*/
// function callApi(url) {
//     const op = fetch(url);
//     return op;


// }
// let ans = callApi("https://jsonplaceholder.typicode.com/posts ").
//     then(ip => {
        // console.log(ip)
        // console.log(ip.json())
//         return ip.json()
//     }).then((ans) => {
//         console.log("array", ans)
//         callApi(`https://jsonplaceholder.typicode.com/posts/${ans[0].id} `).
//             then(ip => {
                // console.log(ip)
                // console.log(ip.json())
//                 return ip.json()

//             }).then(ip => {
//                 console.log(ip)

//                 callApi(`https://jsonplaceholder.typicode.com/posts/${ip.id}/comments `).
//                     then(ip => {
                        // console.log(ip)
                        // console.log(ip.json())
//                         return ip.json()

//                     }).then(ip => {
//                         console.log(ip)

//                     }).catch(err => console.log(err))

//             })
//     }).catch(err => console.log(err))




/*-------------------------------------------------------------------------------------------------------------------------------------------------*/
// console.log(fetch("https://jsonplaceholder.typicode.com/posts"))
//bad way
// fetch("https://jsonplaceholder.typicode.com/posts").then((response) => {

//     console.log("api response", response);
//     console.log(response.json().then(i=>console.log(i)))
// }).
//     catch(err => console.log(err))

// correct way



// console.log(fetch("https://jsonplaceholder.typicode.com/posts"))

// console.log(fetch("https://jsonplaceholder.typicode.com/posts")
//     .
//     then((response) => {
//         return response.json()
//     }))


// let arr = []
// fetch("https://jsonplaceholder.typicode.com/posts")
//     .
//     then((response) => {
//         return response.json()
//     }).
//     then((data) => {
//         console.log("api data", data)
        // single index me pura data copy kar dega
        // arr.push(data)
//         for (let i = 0; i < data.length; i++) {
//             arr.push(data[i])
//         }
//     }).
//     catch(error => console.log("Error aa gyi hai", error))
// console.log(arr)


// let arr1 = [38, 2136, 89, 980, 8435]
// console.log(arr1)

/*-------------------------------------------------------------------------------------------------------------------------------------------------*/
//Api calling using fetch

// let arr = []
// fetch("https://jsonplaceholder.typicode.com/posts").then(response => response.json()).
// then((data) => {
//     console.log(data)
//     for (let i = 0; i < data.length; i++) {
//         arr.push(data[i])
//     }
// }).
// catch(error => console.log("Error aa gyi hai", error))
// console.log(arr)


/*-------------------------------------------------------------------------------------------------------------------------------------------------*/


//optional chaining (?)- it ignore the null or undefined value if you are destruute


// const user = {
//     uid: "c2115",
//     uName: "Jagmohan Rai",
//     age: "Esi bate batai nhi jati hai",
//     kaam: function () {
//         console.log("I am a FSD Coach")
//     },
//     vision: {
//         Sabko: "Barbad karna ",
//         kaamHua: function () {
//             console.log("Nhi hua lekin kar dunga")
//         },
//         arr:undefined
//     }

// }
// console.log(user.uid)
// console.log(user ?.vision ?.kaam())
// console.log(user ?.vision .kaam())
// console.log(user ?.vision?.arr?.map(i=>console.log(i)))

/*-------------------------------------------------------------------------------------------------------------------------------------------------*/
//ASYNC & AWAIT
/*-------------------------------------------------------------------------------------------------------------------------------------------------*/
// async function callApiData() {

//     const res1 = await fetch(`https://jsonplaceholder.typicode.com/posts`);
//     const ans1 = await res1.json();
//     console.log("ans1", ans1)
//     const res2 = await fetch(`https://jsonplaceholder.typicode.com/posts/${ans1[0].id}`);
//     const ans2 = await res2.json();
//     console.log("ans2", ans2)
//     const res3 = await fetch(`https://jsonplaceholder.typicode.com/posts/${ans2.id}/comments`);
//     const ans3 = await res3.json();
//     console.log("ans3", ans3)
//     const res4 = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${ans3[0].id}`);
//     const ans4 = await res4.json();
//     console.log("ans4", ans4)



// }

// callApiData()

/*-------------------------------------------------------------------------------------------------------------------------------------------------*/

let arr1 = []
async function apicall(url) {
    try {
        const data = await fetch(url);
        console.log(data)
        const res = await data.json()
        // console.log(res)
        for (let i = 0; i < res.length; i++) {
            arr1.push(res[i])
        }
        // return arr1
    } catch (e) {
        console.log(e)
    }
}
// apicall("https://jsonplaceholder.typicode.com/posts")
// setTimeout(()=>console.log(arr1),5000)
console.log(arr1)
// async function fun() {
//     let ans = await apicall("https://jsonplaceholder.typicode.com/posts");
    // console.log(ans)
// }
// fun();

/*-------------------------------------------------------------------------------------------------------------------------------------------------*/
