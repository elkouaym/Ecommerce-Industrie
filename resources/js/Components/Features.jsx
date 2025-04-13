// import SectionTitle from "../SectionTitle/SectionTitle";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { ShoppingCart } from "lucide-react";
import img1 from "../../js/Assest/img/b21312041b659c3a76a410ee89287d2a.jpg";

const Features = () => {

    const features = [
        {
            title: 'library stool',
            status: 'New',
            price: '$250',
            image: img1,
            currentPrice: '$200',
        },
        {
            title: 'library stool Chair',
            status: 'Sales',
            price: '$250',
            image: 'https://www.bricop.ma/images/thumbnails/200/200/detailed/45/7acd94559d41af01377f0f7b3883c855.jpg',
        },
        {
            title: 'library stool Chair',
            price: '$250',
            image: 'https://www.bricop.ma/images/thumbnails/200/200/detailed/34/9f6c181d1405c81f4b4bad22babfd56f.jpg',
        },
        {
            title: 'library stool Chair',
            status: 'New',
            price: '$250',
            image: 'https://www.bricop.ma/images/thumbnails/200/200/detailed/34/f58078dc27b51605c458ecc9f58a3db9.png',
            currentPrice: '$200',
        },
        {
            title: 'library stool',
            status: 'New',
            price: '$250',
            image: 'https://www.bricop.ma/images/thumbnails/200/200/detailed/41/0cc4e9f55c3d1075c22ddd859c9527c1.jpeg',
            currentPrice: '$200',
        },
        {
            title: 'library stool Chair',
            status: 'Sales',
            price: '$250',
            image: 'https://www.bricop.ma/images/thumbnails/200/200/detailed/37/291ff6a0e756848f599a92e986b37e0f.png',
        },
        {
            title: 'library stool Chair',
            price: '$250',
            image: 'https://www.bricop.ma/images/thumbnails/380/350/detailed/32/999ec0d40ec6011ff9f2f798f70a85ec.png',
        },
        {
            title: 'library stool Chair',
            status: 'New',
            price: '$250',
            image: 'https://www.bricop.ma/images/thumbnails/200/200/detailed/42/729e42e63520c8ea60fc1379b92af188.jpg',
            currentPrice: '$200',
        },
    ];

    const settings = {
        dots: false,
        autoplay:true,
        lazyLoad:'ondemand',
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 3
    };

    return (
        <div>
            <div className="lg:container mx-auto ">
                {/* <SectionTitle title="Featured Products" mb='mb-11'></SectionTitle> */}

                <div className={`w-full flex items-center justify-center`}>
            <h1 className={` text-[#272343] font-semibold font-inter capitalize `}>Featured Products</h1>
        </div>

                <div className="slider-container features_slider w-full">
                    <Slider {...settings}>
                        {
                            features?.map((feature, index) => (
                                <div key={index} className="p-4">
                                    <div className="feature_image mb-4 relative">
                                        <img className="w-full h-[400px] object-cover" src={feature?.image} alt={feature?.title} />
                                        {/* {
                                            feature?.status && (
                                                <div className="absolute top-4 left-4 bg-[#007580] text-white px-2 py-1 rounded-lg">
                                                    <button className="text-sm font-inter font-normal">{feature?.status}</button>
                                                </div>
                                            )
                                        } */}
                                    </div>
                                    <div className="feature_content">
                                        <div className="flex items-center justify-between">
                                            <h4 className="text-base text-primary capitalize font-inter font-normal mb-4">{feature?.title}</h4>
                                            <span className="bg-primary h-[44px] w-[44px] rounded-lg flex items-center justify-center">
                                                <ShoppingCart size='1.5rem' color="#fff"  />
                                                </span>
                                        </div>
                                        <p className="text-xl flex items-center gap-2 text-primary font-semibold font-inter ">
                                            {feature?.price} 
                                            {
                                                feature?.currentPrice && (
                                                    <span className="text-sm text-[#9a9caa] font-inter font-normal">{feature?.currentPrice}</span>
                                                )
                                            }
                                        </p>
                                    </div>
                                </div>
                            ))
                        }
                    </Slider>
                </div>

            </div>
        </div>
    );
};

export default Features;