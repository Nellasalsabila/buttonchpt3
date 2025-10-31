"use client"


import { ButtonSuccess, ButtonWarning, ButtonDanger, ButtonOutlineSucces } from "../../components/jenjangsection/button";



const TestButton = () => {
   return(
       <div className="m-10">
           <ButtonSuccess type="button" onClick={() => alert("Success button clicked!")}>
               Success Button
           </ButtonSuccess>
           <ButtonWarning type="button" className="ml-2" onClick={() => alert("Warning button clicked!")}>
               Warning Button
           </ButtonWarning>
           <ButtonDanger type="button" className="ml-2" onClick={() => alert("Danger button clicked!")}>
               Danger Button
           </ButtonDanger>
           <ButtonOutlineSucces type="button" className="ml-2" onClick={() => alert("OutlineSucces button clicked!")}>
               Success Outline Button
           </ButtonOutlineSucces>
            <ButtonOutlineSucces type="button" className="ml-2" onClick={() => alert("OutlineSucces button clicked!")}>
               Success Outline Danger
           </ButtonOutlineSucces>
            <ButtonOutlineSucces type="button" className="ml-2" onClick={() => alert("OutlineSucces button clicked!")}>
               Success Outline Info
           </ButtonOutlineSucces>
       </div>
   )
}


export default TestButton;