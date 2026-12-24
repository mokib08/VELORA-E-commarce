import { Link } from 'react-router-dom'
import '../../style/page/about/About.scss'

const About = () => {
  return (
    <div className='inner-page about-page'>
      <div className="page-banner">
        <div className="eyebrow">A little about us</div>
        <h1>Clothing with <br /> <em>character</em></h1>
        <p>we belive the best wardrobe is the one that feels completely your own.</p>
      </div>

      <div className="about-story">
        <img src="/product-assets/summer_home.png" alt="" />
        <div>
          <span className="eyebrow">Our point of view</span>
          <h2>Less noise.<br /><em>More you.</em></h2>
          <p>Clothing is a considered edit of everyday pieces, made for the moments that make up your life. We look for thoughtful details, wearable silhouettes and the kind of comfort that never goes out of style.</p>
          <p>Our approach is simple: make getting dressed feel easy, personal and a little more special.</p>
          <Link className="text-link" to="/shop">Discover the collection <i className="ri-arrow-right-line" /></Link>
        </div>
      </div>

      <div className="about-values">
        <div>
          <span>01</span>
          <h3>Thoughtful choices</h3>
          <p>Pieces selected for versatility and lasting appeal.</p>
        </div>
        <div>
          <span>02</span>
          <h3>Everyday comfort</h3>
          <p>Wearable style that works around real life.</p>
        </div>
        <div><span>03</span>
          <h3>Personal style</h3>
          <p>Room to make every look your own.</p>
        </div>
      </div>
    </div>
  )
}

export default About
