import BannerImage from './assets/banner.jpg';
export default function Banner() {
    return (
        <div className='banner-top'>
     <img src={BannerImage} alt="Banner" style={{width:"100%"}} />
     </div>
    )
}