import React, { useState, useEffect } from 'react'
import './footer.css'

export default function Footer() {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem('theme') || 'dark';
    });

    useEffect(() => {
        const observer = new MutationObserver(() => {
            const t = document.documentElement.getAttribute('data-theme') || 'dark';
            setTheme(t);
        });
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
        const t = document.documentElement.getAttribute('data-theme') || 'dark';
        setTheme(t);
        return () => observer.disconnect();
    }, []);

    const logoSrc = theme === 'light' ? 'images/logo-light.png' : 'images/logo-w.png';

  return (
    <div className='footer'>
        <div className='boxs'>
            <div className="box">
                <div className="logo">
                    <img src={logoSrc} alt="" />
                </div>
                <p>وكالة إبداعية متكاملة تقدم حلولاً مبتكرة في الطباعة والتسويق والتصميم الرقمي.</p>
                <i className="fa-solid fa-earth-africa"></i>
                <i className="fa-solid fa-at"></i>
                <i className="fa-solid fa-share-nodes"></i>
            </div>
            <div className="box">
                <h2>الخدمات</h2>
                <ul>
                    <li>تصميم الهوية البصرية</li>
                    <li>الطباعة الرقمية</li>
                    <li>التسويق الإلكتروني</li>
                    <li>إدارة قنوات التواصل</li>
                </ul>
            </div>
            <div className="box">
                <h2>روابط سريعة</h2>
                <ul>
                    <li>قسم الطباعه </li>
                    <li> قسم التسويق الالكتروني</li>
                    <li>من نحن ؟</li>
                    <li>التواصل معنا</li>
                </ul>
            </div>
             <div className="box">
                <h2> تواصل معنا </h2>
                <ul>
                    <li> مصر - الجيزة - هرم - مشعل </li>
                    <li> 01020010146 </li>
                </ul>
            </div>
        </div>
    </div>
  )
}
