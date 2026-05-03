import React from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Link } from "react-router";
export default function MainHeader() {
  return (
    <div className="pb-5 flex justify-center w-full">
        <div className="container flex justify-between bg-black text-white rounded p-4">
          <Link className="text-[20px]" to='/'>Prudacts</Link>
          <div className="w-full flex justify-end items-center gap-3">
          <Link className="text-[20px]" to='/Login'>Login</Link>
          <span>|</span>
          <Link className="text-[20px]" href="">Register</Link>
          </div>

        </div>
      </div>
  )
}
