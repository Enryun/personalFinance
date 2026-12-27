import React from 'react'
import screenshot1 from '../../../Image/POS1.webp';
import screenshot2 from '../../../Image/POS2.webp';
import screenshot3 from '../../../Image/POS3.webp';
import screenshot4 from '../../../Image/POS4.webp';
import './POS.scss'
import appstore from '../../../Image/appStore.webp';
import {Link} from 'react-router-dom';
import logo from '../../../Image/POS_Logo.webp';



const Pos = () => {
    return (
        <div>
            <div className="big-background">
                <h1>Transform your Ipad with</h1>
                <div className="pos-container">
                    <h1 className="pos">UCoffee</h1>
                    <a href="https://apps.apple.com/us/app/id1530719536?fbclid=IwAR2I0YNm3eYD8i6E-y2pQWpGnGtfaMNTA5EjsqgM5REU3MRlyN-Lq29nKQY" target="_blank" rel="noopener noreferrer">
                        <img decoding="async" className="applogo" alt="AppStore" src={logo}/>
                    </a>
                </div>
            
                <img decoding="async" src={screenshot1} alt="" className="image_1" />
            </div>
            
            <div className="pos_block">
                <h2>Easy to Use and <Link className="link" to='/ucoffee-setup/'>Set Up</Link></h2>
                <div className="gradient-border" id="box">
                    <img decoding="async" src={screenshot3} alt="" className="other_image" />

                </div>
            </div>
            <div className="pos_block">
                <div className="gradient-border" id="box">
                    <img decoding="async" src={screenshot2} alt="" className="other_image" />
                </div>
                
                <h2 className="small-title">Simple Solution for Small Business</h2>
            </div>
            <div className="pos_block">
                <h2 className="small-title">Compatible with POS Printer and Cash Drawer</h2>
                <div className="gradient-border" id="box">
                    <img decoding="async" src={screenshot4} alt="" className="other_image" />
                </div>   
            </div>
            
            <div className="pos-foot">
                <h3>Free to Try. Get it Now!</h3>
                <a href="https://apps.apple.com/app/id1529449644?fbclid=IwAR2I0YNm3eYD8i6E-y2pQWpGnGtfaMNTA5EjsqgM5REU3MRlyN-Lq29nKQY" target="_blank" rel="noopener noreferrer">
                    <img decoding="async" className="appstore" alt="AppStore" src={appstore}/>
                </a>
                <h3>Already Downloaded. Go to <Link to='/ucoffee-setup/' className="link">Set Up</Link></h3>

                {/* Policy Link */}
                <div className="policy-link-container">
                    <Link to="/policy/ucoffee/" className="policy-link">
                        Privacy Policy & Terms of Service
                    </Link>
                </div>
            </div>
            
        </div>
    )
}

export default Pos