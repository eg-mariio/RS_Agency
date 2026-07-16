import React from 'react'

export default function HowWork() {
  return (
    <div className='how_work'>
        <div className="how-content">
            <h2>كيف نعمل؟</h2>
            <p className='sub'>خطوات مدروسة لنقل فكرتك من الورق إلى الواقع</p>
            <div className="process">
                <div className="icon">
                    <i className="fa-regular fa-lightbulb"></i>
                    <h3>الفكرة والبحث</h3>
                    <p>فهم متطلباتك وتحليل السوق والجمهور.</p>
                </div>
                <div className="icon">
                    <i className="fa-solid fa-file-pen"></i>
                    <h3>التخطيط والرسم</h3>
                    <p>رسم المسودة الأولى ووضع الخطة التنفيذية.</p>
                </div>
                <div className="icon">
                    <i className="fa-solid fa-palette"></i>
                    <h3>التنفيذ والإبداع</h3>
                    <p>تحويل الخطط إلى تصاميم وحملات واقعية.</p>
                </div>
                <div className="icon">
                    <i className="fa-solid fa-rocket"></i>
                    <h3>الإطلاق والنتائج</h3>
                    <p>تسليم المشروع ومتابعة الأثر والنجاح.</p>
                </div>
            </div>
        </div>
    </div>
  )
}
