import React from 'react'

export default function Contact({ setCurrentView }) {
  return (
      <div className='contact'>
        <button onClick={() => setCurrentView('contact')}>اطلب استشارة مجانية</button>
        <div className="info">
            <h2>جاهز لنبدأ رحلة النجاح معاً؟</h2>
            <p>تواصل معنا اليوم واحصل على استشارة مجانية لمشروعك القادم.</p>
        </div>
    </div>
  )
}
