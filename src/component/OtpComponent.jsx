import React, { useEffect, useRef, useState } from 'react'

const OtpComponent = ({otpLength=6}) => {
    const [otp,setOtp] = useState(new Array(otpLength).fill(""));
    const otpRef = useRef([]);

    const handleChange=(e,index)=>{
        let value = e.target.value.trim();
        console.log("Handle Change Value =>",value)
        
        if(isNaN(value)){
            return;
        }
       
        let otpData = [...otp];
        otpData[index] = value.slice(-1);
        setOtp(otpData);
        value && otpRef.current[index+1]?.focus();
    }

    const handleKeyDown =(e,index)=>{
        let value = e.key;
        if(value =="ArrowRight"){
             otpRef.current[index+1]?.focus();
             return;
        }
        if(value =="ArrowLeft"){
             otpRef.current[index-1]?.focus();
            return;
        }
        if(!e.target.value && value =="Backspace"){
           
            let otpData = [...otp];
            otpData[index] = "";
            setOtp(otpData);
            otpRef.current[index-1]?.focus();
            return;
        }
    }
    
    useEffect(()=>{
        otpRef.current[0]?.focus();
    },[])

  return (
    <>
    <div>OtpComponent</div>

    <div className='otpWrapper'>
    {otp.map((otp,index)=>(
        <input 
            type='text' 
            key={index}
            className='otp'
            value={otp}
            ref={(currentRef)=>otpRef.current[index]= currentRef}
            onKeyDown={(e)=>handleKeyDown(e,index)}
            onChange={(e)=>handleChange(e,index)}
         />
    ))}
    </div>
    </>
    
  )
}

export default OtpComponent