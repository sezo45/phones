export default function Login() {
  let styleInput =
    "inpu form-control w-62.5 h-10 border-0  border-b border-b-blue-300 rounded-[7px]";
  return (
    <div className="flex justify-center ">
      <div className="container w-full h-dvh flex justify-center items-center">
        <div className="overflow-hidden bg-black text-white w-[90%] h-[95%] md:w-120 md:h-120 lg:w-120 lg:h-120 rounded-2xl shadow-2xl shadow-black flex flex-col items-center justify-center gap-5">
          {/* <img
            src="https://media.wired.com/photos/65e83cc9b8ffa5f8fa84c893/3:2/w_1600,c_limit/wired-uk-google-watching.jpg"
            width={250}
            alt=""
          /> */}
          <h1 className="text-[23px] font-bold">User Login</h1>
          <input className={styleInput} placeholder="Email ID" type="email" />
          <input
            className={styleInput}
            placeholder="Password"
            type="password"
          />
          <div className="flex gap-2 pb-3">
            <input type="checkbox" id="swop" />
            <label for="swop">اظهار كلمة المرور</label>
          </div>
          <button className="btn btn-info w-30   hover:-translate-y-1 transition duration-400">
            Login
          </button>
        </div>
      </div>
    </div>
  );
}
