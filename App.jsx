import { useContext, useState } from "react"
import  './index.css'
import {settingcontext }from "./SettingsContext"
const allVlue={
  language: "Arabic",
  theme: "Light",
  fontSize: 16
}
export default function App(){
  const [inf,setInf]=useState(allVlue)
 return < settingcontext.Provider value={{inf:inf,setInf:setInf}}>
  <div  className={inf.theme === "Light" ? "container1":"container2"}>
    <Header />
    <Main/>
<Settings/>
</div>
  </settingcontext.Provider>
  
}
function  Header(){
  const data=useContext(settingcontext)

  return(
    <div className="header">
    <h1 className={data.inf.theme === "Light" ? "styleh1":"styleh2"}>language: {data.inf.language}</h1>
    </div>
  )
}
function Main (){
  return(
    <div className="main">

    <Profile/>
    <Article/>
    </div>
  )
}
function Settings (){
  const data = useContext(settingcontext)
  
  return(
    <div className="settings">
    <button onClick={()=>
    data.inf.language === "Arabic" ?(  data.setInf({...data.inf,
      language:"English"})):(  data.setInf({...data.inf,
      language:"Arabic"}))}>Change Language</button>
    <button onClick={()=>
    data.inf.theme === "Light" ? ( data.setInf({...data.inf,
      theme:"dark"})):( data.setInf({...data.inf,theme:"Light"}))
   }>Change Theme</button>
    <button onClick={()=> data.setInf({...data.inf,
      fontSize:data.inf.fontSize+2})}>Increase Font Size
      </button>
    </div>
  )
}
function Profile (){
  const data=useContext(settingcontext)
  return(
    <div className="profile">
    <h3 className={data.inf.them === "Light" ? "h3dark" :"h3light"}>Current Font Size: {data.inf.fontSize}</h3>
    </div>
  )
}

function Article (){
  const data=useContext(settingcontext)
  return(
    <div className={data.inf.them ===  "Light" ?"card":"card2"}>
<h1 className={data.inf.them === "Light" ? "cardh1":"cardh2"}>This article is displayed using {data.inf.theme} theme.</h1>    
</div>
  )
}