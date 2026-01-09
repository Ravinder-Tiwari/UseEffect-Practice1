import React, { useEffect,useState } from 'react';
import axios from 'axios'
const App = () => {

  const [name, setName] = useState('');
  const [count, setCount] = useState(30);
  const [url, setUrl] = useState([]);
  useEffect(function(){
    async  function gtiHubProfile(){
      let response =await axios.get(`https://api.github.com/users?per_page=${count}`)
      setUrl(response.data)
      // console.log(response.data)
  }
    gtiHubProfile()
  },[count]) //dependency Array

  function handleChange(e){
    setName(e.target.value.toUpperCase( ))
    console.log(name)
  }
  return (
    <>
      <div className='h-screen bg-black text-white p-10 flex items-center justify-center  flex-wrap gap-3'>
        <input type="Number" className='text-white  border fixed top-1/10' placeholder='Enter' value={count} onChange={(e)=>{
         
          setCount(e.target.value)
          //  let set = setInterval(() => {
          //    console.log(count)
          //  }, 1000);
        }}/>
          {/* <img src={url} alt="" /> */}
        {url.map(function(elem,idx){
            return <img key={idx} src={elem.avatar_url} className='h-25 w-25' alt=""/>
        })}
    </div>
    </>
  );
};

export default App;
