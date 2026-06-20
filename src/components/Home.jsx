import HomeHero from './HomeHero';
import HomeImpact from './HomeImpact';
import HomeAudience from './HomeAudience';
import HomeAbout from './HomeAbout';
import HomeMethodology from './HomeMethodology';
import HomeWhyChoose from './HomeWhyChoose';
import HomeCertification from './HomeCertification';
import HomeTrainers from './HomeTrainers'; /* <-- 1. We imported the new Trainers section here */
import HomeTestimonials from './HomeTestimonials';
import HomeFaq from './HomeFaq';
import HomeContact from './HomeContact';

export default function Home({ announcements, testimonials }) {
  return (
    <>
      <HomeHero announcements={announcements} />
      <HomeImpact />
      
      <HomeAudience /> 
      
      <HomeAbout />
      <HomeMethodology />
      <HomeWhyChoose />
      
      <HomeCertification />
      
      {/* 2. We plug the new Trainers section in right here! */}
      <HomeTrainers />
      
      {/* Your dynamic static data */}
      <HomeTestimonials testimonials={testimonials} />
      
      <HomeFaq />
      <HomeContact />
    </>
  );
}