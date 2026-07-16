import React, { useState } from 'react'
import './contact.css'
import Footer from '../footer/footer'
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // service_2yh7q4s
  //template_d069oug
  //F5NA3i2XrO8jKDWcj
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
        await emailjs.sendForm(
        "service_v7bg4ii",
        "template_d069oug",
        e.target,
        "F5NA3i2XrO8jKDWcj"
        );

        setSubmitted(true);
        e.target.reset();
    } catch (error) {
        console.error("EmailJS Error:", error);

        alert(`
        Status: ${error.status}
        Text: ${error.text}
        Message: ${error.message}
        `);
    }

    setLoading(false);
  };

  return (
    <div className='form'>
        <div className="container">
            
            <div className="left">
                <iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1733.8274808607268!2d31.139429728789626!3d29.989263024655973!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjnCsDU5JzE2LjEiTiAzMcKwMDgnMjguNyJF!5e0!3m2!1sen!2seg!4v1783591795808!5m2!1sen!2seg" width="600" height="450"  allowFullScreen={true} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" title="موقعنا"></iframe>
                <div className="boxs">
                    <div className="box">
                        <span>اتصل بنا</span> <i className="fa-solid fa-phone"></i> 
                        <h3>01020010146</h3>
                    </div>
                    <div className="box">
                         <span>البريد الالكتروني </span> <i className="fa-solid fa-envelope"></i>
                        <h3>RsAgency202@gmail.com</h3>
                    </div>
                    <div className="box time">
                         <span> اوقات العمل </span> <i className="fa-regular fa-clock"></i>
                        <div>
                            <p>الأحد - الخميس</p>
                            <p>09:00 ص - 06:00 م</p>
                        </div>
                        <div>
                            <p>الجمعة - السبت</p>
                            <p>مغلق</p>
                        </div>
                    </div>
                </div>
               <div className="action">
                    <a href="https://wa.me/201020010146" target="_blank" rel="noopener noreferrer" className="whatsapp-btn">
                        تحدث عبر واتساب <i className="fa-brands fa-whatsapp"></i>
                    </a>
                    <div className="icons">
                        <a href="https://www.facebook.com/share/17u34g17DD/" target="_blank" rel="noopener noreferrer">
                            <i className="fa-brands fa-facebook-f"></i>
                        </a>
                        <a href="https://www.instagram.com/rs_agency4?igsh=MTV2Ym91Y3J2aWw0ag==" target="_blank" rel="noopener noreferrer">
                            <i className="fa-brands fa-instagram"></i>
                        </a>
                        <a href="https://www.linkedin.com/in/rs-agency-b66a30421" target="_blank" rel="noopener noreferrer">
                            <i className="fa-brands fa-linkedin-in"></i>
                        </a>
                    </div>
               </div>
            </div>
            
            <div className="right">
                <h2>دعنا نتحدث عن مشروعك</h2>
                <p>نحن هنا لتحويل أفكارك إلى واقع رقمي مبهر. املأ النموذج وسيتصل بك خبراؤنا قريباً.</p>
                {submitted ? (
                  <div className="success-msg">
                    <i className="fa-solid fa-circle-check"></i>
                    <h3>تم إرسال رسالتك بنجاح!</h3>
                    <p>سنتواصل معك في أقرب وقت ممكن.</p>
                    <button onClick={() => setSubmitted(false)}>إرسال رسالة أخرى</button>
                  </div>
                ) : (
                <form onSubmit={handleSubmit}>
                    <div className="form_inp">
                        <div className="inp">
                        <label htmlFor="name">الاسم بالكامل</label>
                        <input type="text" placeholder='ادخل اسمك هنا' name="name" id="name" required />
                    </div>
                    <div className="inp">
                        <label htmlFor="phone"> رقم الهاتف </label>
                        <input type="tel" placeholder='01020010146' name="phone" id="phone" />
                    </div>
                    <div className="inp">
                        <label htmlFor="email"> البريد الالكتروني  </label>
                        <input type="email" name="email" placeholder='rsAgency@gmail.com' id="email" required />
                    </div>
                    <div className="inp">
                        <label htmlFor="ser">  نوع الخدمة  </label>
                        <select name="service" id="ser">
                            <option value="الهوية البصرية">الهوية البصرية</option>
                            <option value="التسويق الالكتروني"> التسويق الالكتروني</option>
                            <option value="خدمات الطباعه"> خدمات الطباعه </option>
                        </select>
                    </div>
                    </div>
                    <div className="txt">
                        <label htmlFor="msg"> رسالتك </label>
                        <textarea name="message" id="msg" placeholder="كيف يمكننا مساعدتك؟"></textarea>
                    </div>
                    <button type="submit" disabled={loading}>
                      {loading ? 'جاري الإرسال...' : 'ارسال الرسالة'}
                    </button>
                </form>
                )}
            </div>
            
        </div>
        <Footer></Footer>
    </div>
  )
}

export default Contact;
