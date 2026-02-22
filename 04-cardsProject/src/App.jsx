import './index.css' 
import Card from './components/Card.jsx'

const jobOpenings = [
  {
    id: 1, // Added an ID which is highly recommended for React .map() keys
    Logo: "https://cdn.worldvectorlogo.com/logos/amazon-simple.svg",
    Company: "Amazon",
    date: "5 days ago",
    post: "Senior UI/UX Designer",
    tag1: "Part-Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Mumbai, India"
  },
  {
    id: 2,
    Logo: "https://cdn.worldvectorlogo.com/logos/google-g-2015.svg",
    Company: "Google",
    date: "2 days ago",
    post: "Frontend Developer",
    tag1: "Full-Time",
    tag2: "Mid Level",
    pay: "$95/hr",
    location: "Bangalore, India"
  },
  {
    id: 3,
    Logo: "https://cdn.worldvectorlogo.com/logos/apple-13.svg",
    Company: "Apple",
    date: "1 week ago",
    post: "iOS Software Engineer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$150/hr",
    location: "Cupertino, CA"
  },
  {
    id: 4,
    Logo: "https://cdn.worldvectorlogo.com/logos/meta-3.svg",
    Company: "Meta",
    date: "3 weeks ago",
    post: "React Native Developer",
    tag1: "Contract",
    tag2: "Mid Level",
    pay: "$85/hr",
    location: "Remote"
  },
  {
    id: 5,
    Logo: "https://cdn.worldvectorlogo.com/logos/netflix-logo-icon.svg",
    Company: "Netflix",
    date: "10 hours ago",
    post: "Backend Systems Engineer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$160/hr",
    location: "Los Gatos, CA"
  },
  {
    id: 6,
    Logo: "https://cdn.worldvectorlogo.com/logos/microsoft-5.svg",
    Company: "Microsoft",
    date: "2 weeks ago",
    post: "Cloud Architect",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$140/hr",
    location: "Redmond, WA"
  },
  {
    id: 7,
    Logo: "https://cdn.worldvectorlogo.com/logos/tesla-pure.svg",
    Company: "Tesla",
    date: "4 days ago",
    post: "Embedded Systems Engineer",
    tag1: "Full-Time",
    tag2: "Mid Level",
    pay: "$110/hr",
    location: "Austin, TX"
  },
  {
    id: 8,
    Logo: "https://cdn.worldvectorlogo.com/logos/ibm.svg",
    Company: "IBM",
    date: "1 month ago",
    post: "Cybersecurity Analyst",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: "$130/hr",
    location: "New York, NY"
  },
  {
    id: 9,
    Logo: "https://cdn.worldvectorlogo.com/logos/oracle-corporation-logo.svg",
    Company: "Oracle",
    date: "6 days ago",
    post: "Database Administrator",
    tag1: "Full-Time",
    tag2: "Junior Level",
    pay: "$65/hr",
    location: "Austin, TX"
  },
  {
    id: 10,
    Logo: "https://cdn.worldvectorlogo.com/logos/intel.svg",
    Company: "Intel",
    date: "3 days ago",
    post: "Hardware Engineer",
    tag1: "Part-Time",
    tag2: "Junior Level",
    pay: "$50/hr",
    location: "Santa Clara, CA"
  }
];

const App = () => {
  return (
    <div className="parent">
    {jobOpenings.map (function(elem,id){ 
    return  <Card Logo={elem.Logo} Company={elem.Company} date={elem.date} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} /> } 
    ) }
    </div>
  )
}

export default App
