import React from 'react'


export default function OurWork() {
  return (
    <div className='our_work'>
        <div className="work-content">
            <h3>أحدث أعمالنا</h3>
        <p>مشاريع نفخر بتنفيذها لعملائنا المتميزين</p>
        <div className="imges">
            <div className="row1">
                <div className="img">
                    <img src="images/3.png" alt="" />
                    <div className="over" >
                        <h4>تسويق رقمي</h4>
                        <p>حملة اعلانات ممنهجة</p>
                    </div>
                </div>
                <div className="img">
                    <img src="images/4.png" alt="" />
                    <div className="over">
                        <h4>تصميم واجهات</h4>
                        <p>تصميمات احترافيه من الصفر</p>
                    </div>
                </div>
            </div>
            <div className="row2">
                <div className="img">
                    <img src="images/6.png" alt="" />
                    <div className="over">
                        <h4>طباعة</h4>
                        <p>طباعة كل انواع المطبوعات</p>
                    </div>
                </div>
                <div className="img">
                    <img src="images/5.png" alt="" />
                    <div className="over">
                        <h4>هوية بصرية</h4>
                        <p>نبني لبراندك تفاصيل لعميلك</p>
                    </div>
                </div>
            </div>
        </div>
        </div>
    </div>
  )
}
