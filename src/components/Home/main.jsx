import React from 'react'

export default function Main({ setCurrentView }) {
  return (
    <div className="main-content">
        <div className="img">
            <img src="images/1.png" alt="" />
        </div>
        <div className="data">
            <h1>نصنع أفكاراً <br /> تتحول إلى <span>نتائج</span> </h1>
            <p>نحن وكالة إبداعية متكاملة تدمج بين دقة الطباعة الرقمية، استراتيجيات التسويق الذكي، وتصميم الهويات البصرية التي تترك أثراً لا ينسى.</p>
            <button onClick={() => setCurrentView('contact')}>شاهد اعمالنا</button>
            <button onClick={() => setCurrentView('contact')}>ابدا مشروعك</button>
        </div>
    </div>
  )
}
