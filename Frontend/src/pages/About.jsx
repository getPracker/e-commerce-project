import React from "react"
import Title from '../components/Title';
import { assets } from "../assets/frontend_assets/assets";
import NewsletterBox from '../components/NewsletterBox';

const About = (props) => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={"ABOUT"} text2={"US"}/>
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img className="w-full md:max-w-[450px]" src={assets.about_img} alt=""/>
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>Welcome to Forever, your go-to destination for timeless style and everyday fashion. We believe clothing should not only look good but also feel good, giving you the confidence to express yourself in every moment.</p>
          <p>At Forever, we curate a collection that blends classic designs with modern trends, ensuring there’s something for everyone. From casual essentials to statement pieces</p>
          <b className="text-gray-800">Our Mission</b>
          <p>our mission is to bring you quality fashion at prices that make sense.
            What sets us apart is our passion for detail and our commitment to making shopping simple, fun, and inspiring. Whether you’re refreshing your wardrobe or searching for the perfect outfit, Forever is here to make every choice effortless.Join us in celebrating fashion that’s made to last — because style is forever.</p>
        </div>
      </div>
      <div className="text-4xl py-4">
        <Title text1={"WHY"} text2={"CHOOSE US"}/>
      </div>
      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Quality Assurance:</b>
          <p className="text-gray-600">At Forever, every piece is carefully crafted with premium fabrics and attention to detail, giving you style that’s not only trendy but also made to last.</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Exceptional Customer Service:</b>
          <p className="text-gray-600">We believe shopping should feel personal — our friendly support team is always ready to help, making your experience smooth, reliable, and stress-free.</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Convenience:</b>
          <p className="text-gray-600">With fast delivery, secure checkout, and easy browsing, Forever makes fashion shopping effortless, so you can focus on looking and feeling your best.</p>
        </div>
      </div>

      <NewsletterBox/>
    </div>
  )
};

export default About;
