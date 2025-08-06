
 import { useState,useEffect } from 'react'

function Githubcard({username}) {
 const [profile,setprofile]=useState(null);

 useEffect(()=>{
  fetch(`https://api.github.com/users/${username}`)
  .then(res=>res.json())
  .then(data=>setprofile(data));

 },[username]);

 if (!profile)return <p>Loading...</p>;
  
  return (
    <>
    <h1>User Profile</h1>
    <img src={profile.avatar_url} height={100} width={100}/>
    <p>{profile.name}</p>
    <p>{profile.type}</p>
    <p>{profile.node_id}</p>
    <p>{profile.user_view_type}</p>
  
    </>
    
  )
}
export default Githubcard;