const elPostlist = document.querySelector(".js-users-post-list")

function hanldeRenderPosts (arr){
    for(let post of arr){
        let newLi = document.createElement("Li");
        let newP = document.createElement("P");
        newP.textContent = post.body
        newLi.append(newP)
        elPostlist.append(newLi)
    }
    
};

async function getPosts() {
    try{
        let req = await fetch("https://jsonplaceholder.typicode.com/posts")
        let res = await req.json();
        hanldeRenderPosts(res)
    }
    catch(err){
        console.log(err)

    };
    
}
getPosts()
