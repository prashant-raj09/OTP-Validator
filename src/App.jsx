import React, { useEffect, useRef, useState } from 'react'
import './index.css'
const OTP_LENGTH = 6
const App = () => {
  const [otpArr,setOtpArr] = useState(new Array(OTP_LENGTH).fill(''))
  const refArr = useRef([])
  const handleOnchange = (value,index)=>{
    if(isNaN(value)) return;
    const newVal = value.trim()
    const newOtpArr = [...otpArr]
    newOtpArr[index] = newVal.slice(-1);
    setOtpArr(newOtpArr)
    newVal && refArr.current[index+1]?.focus()
  }
  const handleOnKeyDown = (e,index)=>{
    if(!e.target.value && e.key==="Backspace"){
      refArr.current[index-1]?.focus()
    }
  }
  useEffect(()=>{
    refArr.current[0]?.focus()
  },[])
  return (
    <div className='App'>
      <h1>OTP Validator</h1>
      {
        otpArr.map((value,index)=>{
          return <input 
          key={index} 
          type='text' 
          value={value} 
          onChange={(e)=>handleOnchange(e.target.value,index)}
          className='otp'
          ref={input => refArr.current[index]=input}
          onKeyDown={(e)=>handleOnKeyDown(e,index)}
          />
        })
      }
    </div>
  )
}

export default App
