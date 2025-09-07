let cl=console.log;

const blogForm = document.getElementById('blogForm') ;
const titleControl = document.getElementById('title') ;
const contentControl = document.getElementById('content') ;
const blogContainer = document.getElementById('blogContainer')

const snackbar =(masg, icon)=>{
  swal.fire({
    title:masg,
    icon:icon,
    timer:1500
  })
 }

const blogArr =[
  {
    title: 'HTML5',
    content:'HTML5 ipsum dolor sit amet consectetur adipisicing elit. Natus, unde maiores, temporibus suscipit et nam quia nulla enim molestias ab cumque esse! Ab officiis dolorum laborum et in consequuntur asperiores.'
  },
  {
    title: 'CSS3',
    content:'CSS3 ipsum dolor sit amet consectetur adipisicing elit. Natus, unde maiores, temporibus suscipit et nam quia nulla enim molestias ab cumque esse! Ab officiis dolorum laborum et in consequuntur asperiores.'
  }
]

const  templating=(arr)=>{
  let result = ``;
   arr.forEach(blog=>{
    result+= `  <div class="col-md-4 mb-4">
                <div class="card bg-dark text-white">
                    <div class="card-header">
                        <h3 class="m-0">${blog.title} </h3>
                    </div>
                    <div class="card-body">
                        <p class="m-0">${blog.content}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-outline-success btn-sm">Edit</button>
                        <button class="btn btn-outline-danger btn-sm">Remove</button>
                    </div>
                </div>
            </div>`
   });
  blogContainer.innerHTML = result;
}

const onBlogAdd=(eve)=>{
  eve.preventDefault();

  let obj={
    title: titleControl.value,
    content:contentControl.value
  }
 blogForm.reset()
  cl(obj)
  createBlog(obj)
   .then(res=>{
    cl(res)
    return fetchBlog()
   })
   .then(blog=>{
    cl(blog)
    return templating(blog)
   })
   .catch(err=>{
    snackbar(err, 'error')
   })

}

const createBlog =(obj)=>{
  return new Promise((resolve, reject)=>{
     setTimeout(()=>{
      let err = Math.random() >= .3 ? false : true;
      if(!err){
        blogArr.unshift(obj)
        resolve('Blog created Successfully')
      }else{
        snackbar('Something went wrong while creating data', 'error')
      }
    },1500)
  })

}

const fetchBlog= ()=>{
  return new Promise((resolve, reject)=>{
        setTimeout(()=>{
      let err = Math.random() >= .3 ? false : true;
      if(!err){
      let blog = blogArr;
       resolve(blog)
      }else{
        snackbar('Something went wrong while fetching data', 'error')
      }
    },1200)
  })
  
}




blogForm.addEventListener('submit', onBlogAdd)