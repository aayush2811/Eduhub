import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { 
  Award, 
  Download, 
  Eye, 
  Calendar,
  Clock,
  CheckCircle,
  Briefcase,
  GraduationCap
} from "lucide-react";
import { generateCertificatePDF, generateCertificateId, type CertificateData } from "@/lib/certificate-generator";
import { toast } from "sonner";

// Sample certificates for demo
const sampleCertificates = [
  {
    id: "NGT-ABC12345",
    studentName: "John Doe",
    courseName: "React Development",
    completionDate: "January 3, 2026",
    duration: "2 Months",
    hasInternship: true,
    instructorName: "Dr. Sarah Mitchell",
    status: "completed",
  },
  {
    id: "NGT-DEF67890",
    studentName: "John Doe",
    courseName: "Python Mastery",
    completionDate: "December 15, 2025",
    duration: "3 Months",
    hasInternship: true,
    instructorName: "James Chen",
    status: "completed",
  },
  {
    id: "NGT-GHI11223",
    studentName: "John Doe",
    courseName: "Machine Learning",
    completionDate: "In Progress",
    duration: "3 Months",
    hasInternship: false,
    instructorName: "Dr. Priya Sharma",
    status: "in-progress",
  },
];

const CertificateCard = ({ certificate }: { certificate: typeof sampleCertificates[0] }) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (certificate.status !== "completed") {
      toast.error("Certificate not available yet. Complete the course first!");
      return;
    }

    setIsDownloading(true);
    
    // Simulate a small delay for UX
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const certificateData: CertificateData = {
      studentName: certificate.studentName,
      courseName: certificate.courseName,
      completionDate: certificate.completionDate,
      duration: certificate.duration,
      certificateId: certificate.id,
      hasInternship: certificate.hasInternship,
      instructorName: certificate.instructorName,
    };

    generateCertificatePDF(certificateData);
    toast.success("Certificate downloaded successfully!");
    setIsDownloading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative p-6 rounded-2xl border transition-all duration-300 ${
        certificate.status === "completed"
          ? "bg-card border-border hover:border-accent/50 hover:shadow-large"
          : "bg-muted/50 border-border/50"
      }`}
    >
      {/* Status Badge */}
      <div className="absolute top-4 right-4">
        {certificate.status === "completed" ? (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-xs font-medium">
            <CheckCircle className="w-3 h-3" />
            Completed
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500/10 text-amber-500 text-xs font-medium">
            <Clock className="w-3 h-3" />
            In Progress
          </span>
        )}
      </div>

      {/* Certificate Preview */}
      <div className="mb-4">
        <div className={`aspect-[1.4/1] rounded-xl gradient-hero-bg p-4 flex flex-col items-center justify-center relative overflow-hidden ${
          certificate.status !== "completed" ? "opacity-50" : ""
        }`}>
          {/* Mini certificate design */}
          <div className="absolute inset-2 border border-accent/30 rounded-lg" />
          <Award className="w-8 h-8 text-accent mb-2" />
          <div className="text-[10px] text-primary-foreground/70 uppercase tracking-widest">Certificate of</div>
          <div className="text-sm font-display font-bold text-primary-foreground">Completion</div>
          <div className="mt-2 text-xs text-accent font-semibold text-center px-2 truncate w-full">
            {certificate.courseName}
          </div>
        </div>
      </div>

      {/* Certificate Info */}
      <h3 className="text-lg font-display font-semibold text-foreground mb-2">
        {certificate.courseName}
      </h3>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>{certificate.completionDate}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>{certificate.duration}</span>
        </div>
        {certificate.hasInternship && certificate.status === "completed" && (
          <div className="flex items-center gap-2 text-sm text-accent">
            <Briefcase className="w-4 h-4" />
            <span>Includes Internship Certificate</span>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <Button
          variant={certificate.status === "completed" ? "gradient" : "secondary"}
          className="flex-1"
          onClick={handleDownload}
          disabled={certificate.status !== "completed" || isDownloading}
        >
          {isDownloading ? (
            <>
              <div className="w-4 h-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              Download PDF
            </>
          )}
        </Button>
      </div>

      <p className="text-xs text-muted-foreground mt-3">
        ID: {certificate.id}
      </p>
    </motion.div>
  );
};

// Certificate Generator Form for demo
const CertificateGenerator = () => {
  const [formData, setFormData] = useState({
    studentName: "",
    courseName: "",
    duration: "1 Month",
    hasInternship: false,
  });

  const handleGenerate = () => {
    if (!formData.studentName || !formData.courseName) {
      toast.error("Please fill in all required fields");
      return;
    }

    const certificateData: CertificateData = {
      studentName: formData.studentName,
      courseName: formData.courseName,
      completionDate: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      duration: formData.duration,
      certificateId: generateCertificateId(),
      hasInternship: formData.hasInternship,
    };

    generateCertificatePDF(certificateData);
    toast.success("Certificate generated successfully!");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 rounded-2xl bg-card border border-border"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center">
          <GraduationCap className="w-6 h-6 text-accent-foreground" />
        </div>
        <div>
          <h3 className="text-xl font-display font-bold text-foreground">
            Generate Sample Certificate
          </h3>
          <p className="text-sm text-muted-foreground">
            Try our certificate generator with your own details
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Student Name *
          </label>
          <input
            type="text"
            value={formData.studentName}
            onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
            className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Course Name *
          </label>
          <input
            type="text"
            value={formData.courseName}
            onChange={(e) => setFormData({ ...formData, courseName: e.target.value })}
            className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
            placeholder="e.g., React Development"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Duration
          </label>
          <select
            value={formData.duration}
            onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
            className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:border-accent outline-none"
          >
            <option value="15 Days">15 Days</option>
            <option value="1 Month">1 Month</option>
            <option value="2 Months">2 Months</option>
            <option value="3 Months">3 Months</option>
          </select>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="hasInternship"
            checked={formData.hasInternship}
            onChange={(e) => setFormData({ ...formData, hasInternship: e.target.checked })}
            className="w-5 h-5 rounded border-border text-accent focus:ring-accent"
          />
          <label htmlFor="hasInternship" className="text-sm text-foreground">
            Include Internship Completion Badge
          </label>
        </div>

        <Button variant="gradient" size="lg" className="w-full" onClick={handleGenerate}>
          <Download className="w-5 h-5" />
          Generate & Download Certificate
        </Button>
      </div>
    </motion.div>
  );
};

const Certificates = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24">
        {/* Header */}
        <section className="py-20 gradient-hero-bg relative overflow-hidden">
          <div className="absolute inset-0 hero-glow opacity-30" />
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
                <Award className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-accent">
                  Your Achievements
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-6">
                Your <span className="text-accent">Certificates</span>
              </h1>
              <p className="text-lg text-primary-foreground/70">
                Download your course completion and internship certificates. 
                Each certificate includes a unique verification ID.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Certificates Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Existing Certificates */}
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-display font-bold text-foreground mb-6">
                  Your Earned Certificates
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {sampleCertificates.map((cert, index) => (
                    <CertificateCard key={cert.id} certificate={cert} />
                  ))}
                </div>
              </div>

              {/* Certificate Generator */}
              <div>
                <h2 className="text-2xl font-display font-bold text-foreground mb-6">
                  Try It Out
                </h2>
                <CertificateGenerator />
              </div>
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                About Our Certificates
              </h2>
              <p className="text-muted-foreground mb-8">
                All NextGen-Tech certificates are digitally signed and can be verified 
                using the unique certificate ID. Employers can validate your credentials 
                at our verification portal.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    icon: CheckCircle,
                    title: "Verified",
                    description: "Each certificate has a unique ID for employer verification",
                  },
                  {
                    icon: Award,
                    title: "Industry Recognized",
                    description: "Accepted by 500+ partner companies worldwide",
                  },
                  {
                    icon: Briefcase,
                    title: "Internship Included",
                    description: "Courses 2+ months include internship certificates",
                  },
                ].map((item, index) => (
                  <div key={index} className="p-4 rounded-xl bg-card border border-border">
                    <item.icon className="w-8 h-8 text-accent mx-auto mb-3" />
                    <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Certificates;
