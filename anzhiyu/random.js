var posts=["post/wzzj/","post/done/","post/bl/","post/gsss/","post/zqgs/","post/qycc/","post/sgsh/","post/yswxpp/","post/dtsddxt/","post/jgmt/","post/mzsp3/","post/mzsp2/","post/mzsp4/","post/mzsp1/","post/shan/"];function toRandomPost(){
    pjax.loadUrl('/'+posts[Math.floor(Math.random() * posts.length)]);
  };