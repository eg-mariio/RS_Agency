import React from 'react'
import './social_media.css'
import Footer from '../footer/footer'

export default function SocialMedia({ setCurrentView }) {
  return (
    <div className='social'>
        <div className="container">
            <main>
                <h2>فن <span>النمو الرقمي</span> المتكامل</h2>
                <p>نحول البيانات إلى استراتيجيات نمو ملهمة. نحن لا نقوم بالتسويق فحسب، بل نبني هويات رقمية تسيطر على السوق من خلال التحليل المتقدم والإبداع اللامحدود.</p>
                <button onClick={() => setCurrentView('contact')}>ابدأ رحلة النمو</button>
                <button onClick={() => setCurrentView('contact')}>عرض سابقة الأعمال</button>
            </main>
            <div className="boxs">
                <div className="box">
                    <div>
                      <i className="fa-solid fa-arrow-trend-up"></i>  
                      <p>+240%</p>
                    </div>
                      <h3>840K</h3>
                      <p>زيادة في الوصول العضوي</p>
                </div>
                <div className="box">
                    <div>
                      <i className="fa-solid fa-bullseye"></i>
                      <p>ROI 4.2x</p>
                    </div>
                      <h3>15.2M</h3>
                      <p> نقرات محققة عبر الإعلانات</p>
                </div>
                <div className="box">
                    <div>
                      <i className="fa-solid fa-chart-line"></i>
                      <p>Active</p>
                    </div>
                      <h3>92%</h3>
                      <p> معدل الاحتفاظ بالعملاء </p>
                </div>
            </div>

            <div className="ser">
              <h2>خدماتنا <span>الرقمية</span></h2>
              <div className="row1">
                <div className="box">
                  <i className="fa-solid fa-magnifying-glass-chart"></i>
                  <h3>تحسين محركات البحث SEO</h3>
                  <p>اجعل موقعك يتصدر النتائج الأولى. استراتيجيات متطورة للكلمات المفتاحية والارتباطات القوية لضمان ظهور مستدام.</p>
                  <img src="images/chart.png" alt="" />
                </div>
                <div className="box">
                  <div className="info">
                    <i className="fa-solid fa-bullseye"></i>
                    <h3>إعلانات ممولة</h3>
                    <p>Google, Meta, TikTok <br /> حملات مستهدفة بدقة متناهية لزيادة المبيعات.</p>
                    <span>TikTok</span>
                    <span>Snapchat</span>
                    <span>Google Ads</span>
                  </div>
                </div>
              </div>
              <div className="row2">
                <div className="box">
                  <i className="fa-brands fa-diaspora"></i>
                  <h3>إدارة التواصل</h3>
                  <p>بناء مجتمعات رقمية متفاعلة تعزز ولاء العميل لعلامتك التجارية.</p>
                </div>
                <div className="box">
                  <i className="fa-solid fa-wand-magic-sparkles"></i>
                  <h3>الهوية البصرية</h3>
                  <p>تصميم هويات بصرية تترك أثراً لا ينسى في أذهان جمهورك.</p>
                </div>
                <div className="box">
                  <i className="fa-solid fa-clapperboard"></i>
                  <h3>Video Editng <span>(Montage)</span></h3>
                  <p>قصص بصرية متحركة تشرح منتجاتك بأسلوب إبداعي جذاب و منتاج الفيديو بشكل احترافي .</p>
                </div>
              </div>
            </div>

        </div>

            <section className="control">
              <div className="container">
                <div className="info">
                <h2> لوحة تحكم <span> الذكاء التسويقي </span> </h2>
                <p>نحن نوفر لعملائنا وصولاً كاملاً إلى بيانات حملاتهم من خلال تقارير لحظية متطورة. لا نخفي شيئاً؛ الأرقام هي لغتنا الوحيدة لإثبات النجاح.</p>
                <ul>
                  <li>
                    <i className="fa-regular fa-circle-check"></i>
                    <span>تتبع التحويلات (Conversion Tracking) بكل دقة</span>
                  </li>
                  <li>
                    <i className="fa-regular fa-circle-check"></i>
                    <span>تحليل سلوك المستخدم عبر الحرارة (Heatmaps)</span>
                  </li>
                  <li>
                    <i className="fa-regular fa-circle-check"></i>
                    <span>تقارير أسبوعية وشهرية شاملة للمقاييس الرئيسية</span>
                  </li>
                </ul>
              </div>
              <div className="img">
                <img src="images/chart2.png" alt="" />
              </div>
              </div>
            </section>

          <div className="container">
            <div className="soc_work">
              <h2>نتائج <span>تتحدث عن نفسها</span></h2>
              <p>قصص نجاح لشركائنا الذين سيطروا على السوق</p>
              <div className="boxs">
                <div className="box">
                  <div className="img">
                  <img src="" alt="" />
                </div>
                <div className="data">
                  <h3>تحول رقمي لشركة "فاشن برو"</h3>
                  <p>رفع المبيعات بنسبة 300% خلال 6 أشهر عبر حملات TikTok الإبداعية.</p>
                  <button onClick={() => setCurrentView('contact')}>اقرأ التفاصيل <i className="fa-solid fa-arrow-left-long"></i></button>
                </div>
                </div>
                <div className="box">
                  <div className="img">
                  <img src="" alt="" />
                </div>
                <div className="data">
                  <h3>استراتيجية Lead Gen العقارية</h3>
                  <p>تحقيق 1,200 عميل محتمل شهرياً بجودة عالية وتكلفة أقل بنسبة 40%.</p>
                  <button onClick={() => setCurrentView('contact')}>اقرأ التفاصيل <i className="fa-solid fa-arrow-left-long"></i></button>
                </div>
                </div>
              </div>
            </div>
          </div>

            <div className="contact">
              <h2>هل أنت مستعد <span>للتحليق بعلامتك؟</span></h2>
              <p>دعنا نبني لك استراتيجية تسويقية تضعك في المقدمة. احجز جلستك الاستشارية المجانية اليوم.</p>
              <button onClick={() => setCurrentView('contact')}>احجز موعدك الآن</button>
            </div>

            <Footer></Footer>
    </div>
  )
}
