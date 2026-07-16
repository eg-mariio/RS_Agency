import React from 'react'
import './who_us.css'
import Footer from '../footer/footer'

export default function WhoUs({ setCurrentView }) {
  return (
    <div>
        <div className="container">
            <main>
                <h2>
                    نحن <span>المستقبل الرقمي</span> للإبداع العربي
                </h2>
                <p>
                    من قلب الرياض، ننطلق لنعيد تعريف معايير التصميم والابتكار الرقمي. نحن لسنا مجرد وكالة إبداعية، نحن شركاء نجاح نصيغ رؤاكم لتصبح واقعاً ملموساً يتخطى التوقعات.
                </p>
            </main>
        </div>
        <section className='nums'>
            <div className="boxs">
                <div className="box">
                    <h2>250+</h2>
                    <p>مشروع مكتمل</p>
                </div>
                <div className="box">
                    <h2>120+</h2>
                    <p> عميل سعيد </p>
                </div>
                <div className="box">
                    <h2>15+</h2>
                    <p> خبير إبداعي  </p>
                </div>
                <div className="box">
                    <h2>10</h2>
                    <p>  جوائز تميز  </p>
                </div>
            </div>
        </section>
        <div className="container">
            <section className='vision'>
                <div className="boxs">
                    <div className="box">
                        <i className="fa-solid fa-rocket"></i>
                        <h2>رسالتنا</h2>
                        <p>تمكين الشركات من خلال حلول تصميم وتسويق ذكية، تدمج بين الابتكار التقني والجمال البصري لتحقيق نمو مستدام.</p>
                    </div>
                    <div className="box">
                        <i className="fa-regular fa-eye"></i>
                        <h2>رؤيتنا</h2>
                        <p>أن نكون المنصة الإبداعية الرائدة في المنطقة، حيث يلتقي الفن بالتكنولوجيا لخلق تجارب رقمية لا تُنسى تعزز من مكانة العلامات التجارية العربية عالمياً.</p>
                    </div>
                </div>
            </section>
        </div>
        <section className='why_us'>
            <div className="why_us_ccontent">
                <div className="left">
                    <div className="boxs">
                        <div className="box">
                            <h3>الابتكار</h3>
                            <p>تحدي المألوف دائماً</p>
                        </div>
                        <div className="box">
                            <h3>الشفافية</h3>
                            <p>وضوح تام في كل خطوة</p>
                        </div>
                        <div className="box">
                            <h3>الشغف</h3>
                            <p>محركنا الأساسي للإبداع</p>
                        </div>
                        <div className="box">
                            <h3>الجودة</h3>
                            <p>معيارنا الذي لا نقبل بدونه</p>
                        </div>
                    </div>
                </div>
                
                <div className="right">
                    <h2>لماذا نحن؟</h2>
                    <div>
                        <i className="fa-regular fa-circle-check"></i>
                        <div className="info">
                            <h3>دقة التنفيذ</h3>
                            <p>نلتزم بأعلى معايير الجودة في كل بكسل نصممه.</p>
                        </div>
                    </div>
                    <div>
                        <i className="fa-solid fa-gear"></i>
                        <div className="info">
                            <h3>تفكير استراتيجي</h3>
                            <p>لا نصمم للجمال فقط، بل نصمم لتحقيق نتائج ملموسة.</p>
                        </div>
                    </div>
                    <div>
                        <i className="fa-solid fa-gauge-high"></i>
                        <div className="info">
                            <h3>سرعة ومرونة</h3>
                            <p>نواكب التغيرات المتسارعة في السوق الرقمي بمرونة عالية.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <div className="contact_who">
            <div className="container">
                <h2>هل أنت مستعد لبدء مشروعك القادم؟</h2>
                <p>دعنا نحول أفكارك إلى تجربة رقمية استثنائية. تواصل معنا اليوم لنبدأ الرحلة سوياً.</p>
                <button onClick={() => setCurrentView('contact')}>تواصل معنا الآن</button>
            </div>
        </div>
        <Footer></Footer>
    </div>
  )
}
