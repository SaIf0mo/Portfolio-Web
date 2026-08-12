import { useState } from "react";
import { IoIosMail, IoIosCheckmarkCircle } from "react-icons/io";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import MessageAnimation from "../assets/Massage.json";
import { DotLottiePlayer } from "@dotlottie/react-player";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API Call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1800));
      setIsSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Submission failed", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className=" mt-12 md:mt-24 max-w-6xl mx-auto px-4 transition-all duration-300">
      {/* Header Section */}
      <div className="space-y-3 mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-txt flex items-center gap-2 capitalize">
          <IoIosMail className="text-4xl text-sub" />
          Contact Us
        </h1>
        <p className="text-sub/80 font-medium text-base max-w-2xl leading-relaxed opacity-90">
          Have a question or want to collaborate on a project? We're here to
          help. Drop us a message and we'll get back to you as soon as possible.
        </p>
      </div>

      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        {/* Left: Interactive Form Section */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 flex flex-col gap-5 w-full"
        >
          <div className="flex flex-col md:items-center md:flex-row gap-1.5">
            <label
              htmlFor="name"
              className="text-sm font-semibold text-txt/80 flex-1"
            >
              Name:
            </label>
            <input
              required
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="your name"
              className="flex-2 bg-bg2 p-3.5 rounded-lg text-txt border border-sub focus:outline-none focus:ring-2 focus:ring-sub/20 transition duration-200"
            />
          </div>

          <div className="flex flex-col md:flex-row md:items-center gap-1.5">
            <label
              htmlFor="email"
              className="text-sm font-semibold text-txt/80 flex-1"
            >
              Email Address:
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="flex-2 bg-bg2 p-3.5 rounded-lg text-txt border border-sub focus:outline-none focus:ring-2 focus:ring-sub/20 transition duration-200"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <label
                htmlFor="message"
                className="text-sm font-semibold text-txt/80"
              >
                Message
              </label>
              <span className="text-xs text-sub/70">
                {formData.message.length} / 500
              </span>
            </div>
            <textarea
              id="message"
              name="message"
              required
              maxLength={500}
              rows={5}
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your project..."
              className="bg-bg2 p-3.5 rounded-lg text-txt border border-sub focus:outline-none focus:ring-2 focus:ring-sub/20 transition duration-200 resize-none"
            ></textarea>
          </div>

          {/* Action Button & Feedback */}
          <div className="flex items-center gap-4 mt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-blue text-white px-8 py-3.5 rounded-lg font-medium hover:bg-blue/50 cursor-pointer active:scale-[0.98] transition duration-200 disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center gap-2 min-w-[150px]"
            >
              {isSubmitting ? (
                <>
                  <AiOutlineLoading3Quarters className="animate-spin text-lg" />
                  Sending...
                </>
              ) : (
                "Send Message"
              )}
            </button>

            {isSubmitted && (
              <div className="flex items-center gap-2 text-emerald-500 font-medium text-sm animate-fade-in">
                <IoIosCheckmarkCircle className="text-xl" />
                Message sent successfully!
              </div>
            )}
          </div>
        </form>

        {/* Right: Animation Section */}
        <div className="flex-1 flex items-start justify-center max-w-md mx-auto md:max-w-none w-full aspect-square p-6">
          <DotLottiePlayer
            className="w-full h-full object-contain"
            loop
            autoplay
            src={MessageAnimation}
          />
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
