import jsPDF from "jspdf";

export interface CertificateData {
  studentName: string;
  courseName: string;
  completionDate: string;
  duration: string;
  certificateId: string;
  hasInternship: boolean;
  instructorName?: string;
}

export const generateCertificatePDF = (data: CertificateData): void => {
  const pdf = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  // Background gradient effect (simulated with rectangles)
  pdf.setFillColor(15, 23, 42); // Dark navy
  pdf.rect(0, 0, pageWidth, pageHeight, "F");

  // Decorative border
  pdf.setDrawColor(14, 165, 233); // Cyan accent
  pdf.setLineWidth(1);
  pdf.rect(10, 10, pageWidth - 20, pageHeight - 20);
  pdf.setLineWidth(0.5);
  pdf.rect(15, 15, pageWidth - 30, pageHeight - 30);

  // Corner decorations
  const cornerSize = 20;
  pdf.setFillColor(14, 165, 233);
  
  // Top left corner
  pdf.triangle(10, 10, 10 + cornerSize, 10, 10, 10 + cornerSize, "F");
  // Top right corner
  pdf.triangle(pageWidth - 10, 10, pageWidth - 10 - cornerSize, 10, pageWidth - 10, 10 + cornerSize, "F");
  // Bottom left corner
  pdf.triangle(10, pageHeight - 10, 10 + cornerSize, pageHeight - 10, 10, pageHeight - 10 - cornerSize, "F");
  // Bottom right corner
  pdf.triangle(pageWidth - 10, pageHeight - 10, pageWidth - 10 - cornerSize, pageHeight - 10, pageWidth - 10, pageHeight - 10 - cornerSize, "F");

  // Logo and Header
  pdf.setTextColor(14, 165, 233);
  pdf.setFontSize(16);
  pdf.setFont("helvetica", "bold");
  pdf.text("NextGen-Tech", pageWidth / 2, 30, { align: "center" });

  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(10);
  pdf.setFont("helvetica", "normal");
  pdf.text("AI-Powered Learning Platform", pageWidth / 2, 37, { align: "center" });

  // Certificate Title
  pdf.setFontSize(36);
  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(255, 255, 255);
  pdf.text("CERTIFICATE", pageWidth / 2, 60, { align: "center" });

  pdf.setFontSize(14);
  pdf.setTextColor(14, 165, 233);
  pdf.text("OF COMPLETION", pageWidth / 2, 70, { align: "center" });

  // Decorative line
  pdf.setDrawColor(14, 165, 233);
  pdf.setLineWidth(0.5);
  pdf.line(pageWidth / 2 - 60, 76, pageWidth / 2 + 60, 76);

  // "This is to certify that" text
  pdf.setFontSize(12);
  pdf.setTextColor(200, 200, 200);
  pdf.setFont("helvetica", "normal");
  pdf.text("This is to certify that", pageWidth / 2, 90, { align: "center" });

  // Student Name
  pdf.setFontSize(28);
  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(14, 165, 233);
  pdf.text(data.studentName, pageWidth / 2, 105, { align: "center" });

  // Underline for name
  const nameWidth = pdf.getTextWidth(data.studentName);
  pdf.setDrawColor(100, 100, 100);
  pdf.setLineWidth(0.3);
  pdf.line(pageWidth / 2 - nameWidth / 2, 108, pageWidth / 2 + nameWidth / 2, 108);

  // "has successfully completed" text
  pdf.setFontSize(12);
  pdf.setTextColor(200, 200, 200);
  pdf.setFont("helvetica", "normal");
  pdf.text("has successfully completed the course", pageWidth / 2, 120, { align: "center" });

  // Course Name
  pdf.setFontSize(22);
  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(255, 255, 255);
  pdf.text(data.courseName, pageWidth / 2, 135, { align: "center" });

  // Duration and Date
  pdf.setFontSize(11);
  pdf.setFont("helvetica", "normal");
  pdf.setTextColor(180, 180, 180);
  pdf.text(`Duration: ${data.duration}  |  Completed on: ${data.completionDate}`, pageWidth / 2, 148, { align: "center" });

  // Internship badge if applicable
  if (data.hasInternship) {
    pdf.setFillColor(14, 165, 233);
    pdf.roundedRect(pageWidth / 2 - 35, 154, 70, 8, 2, 2, "F");
    pdf.setFontSize(8);
    pdf.setTextColor(255, 255, 255);
    pdf.setFont("helvetica", "bold");
    pdf.text("INCLUDES INTERNSHIP COMPLETION", pageWidth / 2, 159.5, { align: "center" });
  }

  // Signature section
  const signatureY = data.hasInternship ? 175 : 168;
  
  // Left signature (Instructor)
  pdf.setDrawColor(100, 100, 100);
  pdf.setLineWidth(0.3);
  pdf.line(50, signatureY, 110, signatureY);
  pdf.setFontSize(10);
  pdf.setTextColor(180, 180, 180);
  pdf.setFont("helvetica", "normal");
  pdf.text(data.instructorName || "Dr. Sarah Mitchell", 80, signatureY - 3, { align: "center" });
  pdf.setFontSize(9);
  pdf.text("Course Instructor", 80, signatureY + 5, { align: "center" });

  // Right signature (CEO)
  pdf.line(pageWidth - 110, signatureY, pageWidth - 50, signatureY);
  pdf.setFontSize(10);
  pdf.text("James Chen", pageWidth - 80, signatureY - 3, { align: "center" });
  pdf.setFontSize(9);
  pdf.text("CEO, NextGen-Tech", pageWidth - 80, signatureY + 5, { align: "center" });

  // Certificate ID
  pdf.setFontSize(8);
  pdf.setTextColor(100, 100, 100);
  pdf.text(`Certificate ID: ${data.certificateId}`, pageWidth / 2, pageHeight - 18, { align: "center" });
  pdf.text("Verify at: www.nextgen-tech.com/verify", pageWidth / 2, pageHeight - 13, { align: "center" });

  // Download the PDF
  const fileName = `NextGenTech_Certificate_${data.studentName.replace(/\s+/g, "_")}_${data.courseName.replace(/\s+/g, "_")}.pdf`;
  pdf.save(fileName);
};

export const generateCertificateId = (): string => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let id = "NGT-";
  for (let i = 0; i < 8; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
};
