import React from 'react'
import './print.css'
import Footer from '../footer/footer'

export default function Print({ setCurrentView }) {
  return (
    <div className='print'>
        <div className="container">
            <main>
                <h2>دقة الطباعة، <span>فخامة الهوية</span></h2>
                <p>نحول رؤيتك الإبداعية إلى واقع ملموس باستخدام أحدث تقنيات الطباعة العالمية وخامات فاخرة تليق بعلامتكم التجارية.</p>
            </main>
            <section className="our-print-work">
                <h2>خدماتنا الطباعية</h2>
                <div className="boxs">
                    <div className="box">
                        <img src="images/m1.png" alt="" />
                        <div className="over">
                            <h4>التصميم والطباعة</h4>
                            <h3>الهويات المؤسسية المتكاملة</h3>
                            <p>نوفر حلولاً شاملة لطباعة هويتكم البصرية بأعلى معايير الجودة على مجموعة متنوعة من الورق الفاخر.</p>
                            <button onClick={() => setCurrentView('contact')}> عرض التفاصيل <i className="fa-solid fa-angle-left"></i></button>
                        </div>
                    </div>
                    <div className="box">
                        <img src="images/m2.png" alt="" />
                        <div className="over">
                            <h4>فخامة الملمس </h4>
                            <h3>  بطاقات الأعمال </h3>
                            <p>تقنيات الحفر والبروز مع الورق القطني الفاخر.</p>
                            <button onClick={() => setCurrentView('contact')}> عرض التفاصيل <i className="fa-solid fa-angle-left"></i></button>
                        </div>
                    </div>   
                    <div className="box">
                        <img src="images/m3.png" alt="" />
                        <div className="over">
                            <h4>فخامة الستاير </h4>
                            <h3>  ستاير لتبرز الفخامة  </h3>
                            <p>تقنيات الحفر والبروز مع الخامات القطني الفاخر.</p>
                            <button onClick={() => setCurrentView('contact')}> عرض التفاصيل <i className="fa-solid fa-angle-left"></i></button>
                        </div>
                    </div>
                    <div className="box">
                        <img src="images/m4.png" alt="" />
                        <div className="over">
                            <h4> Giveaways  </h4>
                            <h3>  هدايا لافراد شركتك لتبرز الجودة </h3>
                            <p>تقنيات الحفر والبروز مع الخامات والتغليف الفاخر.</p>
                            <button onClick={() => setCurrentView('contact')}> عرض التفاصيل <i className="fa-solid fa-angle-left"></i></button>
                        </div>
                    </div>   
                </div>
            </section>
            <div className="contact">
                <h2>هل أنت مستعد لتجسيد أفكارك؟</h2>
                <p>تواصل مع مستشارينا اليوم للحصول على استشارة مجانية وعرض سعر مخصص لمشروعك القادم.</p>
                <div className="btn">
                    <button onClick={() => setCurrentView('contact')}>مشاهدة أعمالنا السابقة</button>
                    <button onClick={() => setCurrentView('contact')}>اطلب عرض سعر الآن</button>
                </div>
            </div>

        </div>
        <Footer></Footer>
    </div>
  )
}
