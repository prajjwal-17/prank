const About = () => (
  <section
    id="about"
    className="py-20 px-6 lg:px-12 grid md:grid-cols-2 gap-8"
  >
    <div>
      <h3 className="text-2xl font-semibold mb-4">Introduction</h3>
      <p className="mb-4">
        We take great pleasure in introducing ourselves as a leading security
        organization, providing comprehensive security solutions to Educational
        Institutions, Industrial Establishments, Residential & Shopping
        Complexes, Government Offices, Hotels, and more.
      </p>
      <p>
        We also undertake pre-employment investigations, specialized audits, and
        provide consultancy services. Our organization is professionally managed
        by retired senior Army officers and seasoned professionals, ensuring
        discipline, efficiency, and reliability.
      </p>
    </div>
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
      <h4 className="font-semibold mb-2">Compliance & Legal</h4>
      <ul className="space-y-2 text-slate-300">
        <li>License Number: xxx</li>
        <li>Registration Number: xxx</li>
        <li>GST Number: xxx</li>
      </ul>
      <h4 className="font-semibold mt-4 mb-2">Rates & Engagement</h4>
      <ul className="space-y-2 text-slate-300">
        <li>
          Rates comply with minimum wages; include EPF, ESI, Group Insurance,
          uniforms & accessories
        </li>
        <li>26 days duty cycle (8 hours/day)</li>
        <li>Deployment within 15 days of contract</li>
        <li>GST applicable as per norms</li>
      </ul>
    </div>
  </section>
);

export default About;
