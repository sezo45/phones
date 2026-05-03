import React, { useRef, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
export default function SectionOne() {
const inputEmail = useRef();
const inputNumber = useRef();
const inputQty = useRef();
  const [phones, setphones] = useState([
    {
      name: "iphone 11",
      price: "500 $",
      imgurl:
        "https://i.ebayimg.com/images/g/beQAAOSwz21idaHP/s-l960.webp",
    },
    {
      name: "iphone 13",
      price: "650 $",
      imgurl:
        "https://cdn.supercommerce.io/etisal-store/uploads/iphone-13-blue-select-2021_1_1.png",
    },
    {
      name: "iphone 15",
      price: "800 $",
      imgurl:
        "https://api.mobilaty.com/storage/uploads/1-1724081289.png",
    },
  ]);
  const successsData = ()=>{
    let emailvalue = inputEmail.current.value;
    let numbervalue = inputNumber.current.value;
    let qtyvalue = inputQty.current.value;
    if(emailvalue == "" || numbervalue == "" || qtyvalue == ""){

      toast.error('NULL')
    }
    else{
      toast.success('Data has been sent')
    }
    inputEmail.current.value = "";
    inputNumber.current.value = "";
    inputQty.current.value = "";
  }
  return (
    <div className="w-full h-dvh flex flex-col items-center">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {phones.map((el, index) => {
          return (
            <div className="card bg-base-200 h-100 shadow-sm">
              <figure>
                <img className="object-contain h-70" src={el.imgurl} alt="Shoes"
                />
              </figure>
              <div className="card-body">
                <h2 className="card-title">{el.name}</h2>
                <p>{el.price}</p>
                <div className="card-actions justify-end">
                  <button className="btn btn-primary" onClick={()=>document.getElementById('my_modal_1').showModal()}>Buy Now</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>


<dialog id="my_modal_1" className="modal">
  <div className="modal-box flex flex-col items-start gap-3 bg-black">
    <h3 className="font-bold text-lg">Please Enter The Data</h3>
    <input ref={inputEmail} className="input" placeholder="Email ID" type="text" />
    <input ref={inputNumber} className="input" placeholder="Phone Number" type="number" />
    <input ref={inputQty} className="input" placeholder="Qty" type="number" />
    <div className="modal-action">
      <form method="dialog">
        <button onClick={successsData} className="btn btn-success">Send</button>
      </form>
    </div>
  </div>
</dialog>


    </div>
  );
}