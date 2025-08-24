  let cl= console.log;
const blogForm =document.getElementById('blogForm');
const titleControl = document.getElementById('title');
const contentControl = document.getElementById('content');
const blogContainer = document.getElementById('blogContainer');

let  blogArr=[
    {
    title: 'Html',
    content: 'Html is a Hyper text marqup lang.'
  },
  {
    title: 'javascript',
    content: 'Javascript is a single threaded , Synchronus behaviour lang.'
  }
];


const snackbar =( masg , icon)=>{
  swal.fire(
    {
      title:masg,
      icon:icon,
      timer:1500
    }
  )

}



onBlogSubmit= (eve) =>{
    eve.preventDefault();

    let blogObj ={
         title: titleControl.value ,
         content: contentControl.value
    }

    // cl(blogObj);
    blogForm.reset()
    createBlog(blogObj)

}


const createBlog=(blogObj)=>{
  setTimeout(()=>{
        let err= Math.random() >= .3 ? false :true;
        if(!err){
         blogArr.push(blogObj);
          fetchBlog()
        }else{
           snackbar('Something went wrong while creating new blogs!!! ')
        }
  }, 1500)
}

const fetchBlog =()=>{
    setTimeout(()=>{
        let err= Math.random() >= .3 ? false :true;
        if(!err){
          let data = blogArr;
         templating(data)
        }else{
           snackbar('Something went wrong while fetching   blogs!!! ')
        }
  }, 1200)
}


const templating =(arr)=>{
  let result=``;

  arr.forEach(blog => {
    result+=`  <div class="col-md-4 mb-4">
                <div class="card text-white bg-dark">
                    <div class="card-header">
                        <h3 class="m-0">${blog.title}</h3>
                    </div>
                    <div class="card-body">
                        <p class="m-0">
                           ${blog.content}
                        </p>
                    </div>
                    <div class="card-footer d-flex justify-content-between ">
                        <button type="button" class="btn btn-outline-success btn-sm">Edit</button>
                        <button type="button" class="btn btn-outline-danger btn-sm">Remove</button>
                    </div>
                </div>
            </div> `

 });

     blogContainer.innerHTML = result;
}
//  templating(blogArr);

blogForm.addEventListener('submit', onBlogSubmit)