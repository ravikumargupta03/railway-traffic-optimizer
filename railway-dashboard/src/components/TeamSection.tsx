import { Linkedin, Github, Users, Mail } from "lucide-react";

interface TeamMember {
  name: string;
  role: string;
  linkedinUrl: string;
  githubUrl: string;
  email: string;
  avatar?: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Ranvijay Singh Tomar",
    role: "Team Lead/LeadFrontend Developer",
    linkedinUrl: "https://www.linkedin.com/in/ranvijay-singh-58182a325?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app ",
    githubUrl: "https://github.com/RANVIJAY-TOMAR",
    email: "ranvijaytomar7@gmail.com"
  },
  {
    name: "Raghav Agrawal", 
    role: "Team member/CO-Lead and backend Developer",
    linkedinUrl: "https://www.linkedin.com/in/raghav-agrawal-4431932ab?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    githubUrl: "https://github.com/Raaaghavagrawal",
    email: "agrawalraghav747@gmail.com"
  },
  {
    name: "Ravi Gupta",
    role: "Team member/ Lead UI/UX Designer", 
    linkedinUrl: "https://www.linkedin.com/in/ravi-gupta-2273a2297?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    githubUrl: "https://github.com/ravikumargupta03",
    email: "ravigupta9408@gmail.com"
  },
  {
    name: "Prakhar Gupta",
    role: "Team member/ Lead backend Developer",
    linkedinUrl: "https://www.linkedin.com/in/prakhargupta510?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", 
    githubUrl: "https://github.com/prakhar7080",
    email: "prakhargupta3510@gmail.com"
  },
  {
    name: "Razaur Rahman",
    role: "Team member / Research and Developer",
    linkedinUrl: "https://www.linkedin.com/in/razaur-rahman-bb5310320/",
    githubUrl: "https://github.com/Razaur1611",
    email: "razaurrahman19@gmail.com"
  },
  {
    name: "Puja Kumari",
    role: "Team member/ Research and Developer",
    linkedinUrl: "https://www.linkedin.com/in/puja-kumari-4a87442b7?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    githubUrl: "https://github.com/csds23016-cmyk",
    email: "puja1332005@gmail.com"
  }
];

export function TeamSection() {
  return (
    <section id="team" className="py-16 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Users className="h-8 w-8 text-blue-600 mr-3" />
            <h2 className="text-3xl font-bold text-slate-900">Meet Our Team</h2>
          </div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            The talented individuals behind Niyantrak One, working together to revolutionize railway traffic optimization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 text-center"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-xl font-semibold">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                {member.name}
              </h3>
              
              <p className="text-slate-600 mb-4">
                {member.role}
              </p>
              
              <div className="flex justify-center space-x-3">
                <a 
                  href={member.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors duration-200"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                
                <a 
                  href={member.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 bg-slate-800 text-white rounded-full hover:bg-slate-900 transition-colors duration-200"
                  title="GitHub Profile"
                >
                  <Github className="h-5 w-5" />
                </a>
                
                <a 
                  href={`mailto:${member.email}`}
                  className="flex items-center justify-center w-10 h-10 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors duration-200"
                  title="Send Email"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
