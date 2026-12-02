import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <section id="about" className="container" style={{ padding: '2rem 20px' }}>
      <div className="flex-row" style={{ marginBottom: '4rem' }}>
        <div className="flex-1-500">
          <h2>About Our Institutions</h2>
          <p className="text-lead">
            G.N.R Group of Institutions is run by the Aditya Educational Society, and all of our schools come under this
            society. Together, our institutions are dedicated to nurturing young minds through a perfect blend of
            academics, values, and innovation.
          </p>
          <p className="text-lead">
            Our schools offer quality education from Nursery to X standard, with both day and residential options. Our
            modern teaching methods make learning engaging and effective. We also provide IIT Foundation and competitive
            exam coaching, preparing students to succeed in school and beyond.
          </p>
          <p className="text-lead">
            Our students are also guided toward some of the most sought-after entrance examinations and admissions,
            including Olympiads, Rukmapur Sainik School, Navodaya, Ekalavya Residential Model School, Gurukula, and All
            India Sainik School. This preparation is available at G.N.R Aditya High School, MLA Camp Office Road,
            Achampet 509 375, Dist. Nagarkurnool, and at our other campuses.
          </p>
        </div>
        <div className="flex-1-400">
          <img 
            src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Students learning" 
            className="img-rounded-shadow"
          />
        </div>
      </div>

      <div className="flex-row flex-row-reverse">
        <div className="flex-1-500">
          <h2>Spoken English Skills</h2>
          <p className="text-lead">
            Adding a spoken English program in schools helps kids build confidence and communicate better in real-life situations.
          </p>
        </div>
        <div className="flex-1-400">
          <img 
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Students communicating" 
            className="img-rounded-shadow"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
