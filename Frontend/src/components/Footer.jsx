import React from "react"
import { assets } from "../assets/frontend_assets/assets";

const Footer = (props) => {
  return (
    <div>
        <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
            <div>
                <img src={assets.logo} className="mb-5 w-32" alt="logo image"/>
                <p className="w-full md:w-2/3 text-gray-600">Designed with passion and crafted with care, our collections bring together quality, comfort, and style. We’re committed to creating pieces that elevate your everyday life and leave a lasting impression.</p>
            </div>

            <div>
                <p className="text-xl font-medium mb-5">COMPANY</p>
                <ul className="flex flex-col gap-1 text-gray-600">
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>

            <div>
                <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
                <ul className="flex flex-col gap-1 text-gray-600">
                    <li>+1-000-000-0000</li>
                    <li>contact@foreveryou.com</li>
                </ul>
            </div>
        </div>

        <div>
            <p className="py-5 text-sm text-center ">Copyright 2024@ forever.com - All Rights Reserved</p>
        </div>
    </div>
  )
};

export default Footer;
