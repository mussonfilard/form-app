import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import {
  Upload,
  FileText,
  Link,
  User,
  Phone,
  Mail,
  Briefcase,
  CheckCircle,
} from "lucide-react";

const positions = [
  "Software Engineer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "UI/UX Designer",
  "Project Manager",
  "Data Analyst",
  "DevOps Engineer",
  "Quality Assurance",
  "Human Resources",
  "Marketing Specialist",
  "Finance & Accounting",
];

export function JobApplicationForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    position: "",
    portfolioLink: "",
  });
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [biodataFile, setBiodataFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "cv" | "biodata",
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      if (type === "cv") {
        setCvFile(file);
      } else {
        setBiodataFile(file);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (
      !formData.fullName ||
      !formData.phone ||
      !formData.email ||
      !formData.position
    ) {
      toast({
        title: "Error",
        description: "Mohon lengkapi semua field yang wajib diisi.",
        variant: "destructive",
      });
      return;
    }

    if (!cvFile) {
      toast({
        title: "Error",
        description: "Mohon upload CV Anda.",
        variant: "destructive",
      });
      return;
    }

    if (!biodataFile) {
      toast({
        title: "Error",
        description: "Mohon upload biodata lengkap Anda.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: "Lamaran Berhasil Dikirim!",
      description:
        "Terima kasih telah melamar. Tim HR kami akan segera menghubungi Anda.",
    });

    // Reset form
    setFormData({
      fullName: "",
      phone: "",
      email: "",
      position: "",
      portfolioLink: "",
    });
    setCvFile(null);
    setBiodataFile(null);
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Full Name */}
      <div className="space-y-2">
        <Label
          htmlFor="fullName"
          className="flex items-center gap-2 text-foreground font-medium"
        >
          <User className="h-4 w-4 text-primary" />
          Nama Lengkap <span className="text-destructive">*</span>
        </Label>
        <Input
          id="fullName"
          name="fullName"
          type="text"
          placeholder="Masukkan nama lengkap Anda"
          value={formData.fullName}
          onChange={handleInputChange}
          className="bg-accent border-border focus:border-primary focus:ring-primary"
        />
      </div>

      {/* Email */}
      <div className="space-y-2">
        <Label
          htmlFor="email"
          className="flex items-center gap-2 text-foreground font-medium"
        >
          <Mail className="h-4 w-4 text-primary" />
          Email <span className="text-destructive">*</span>
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="contoh@email.com"
          value={formData.email}
          onChange={handleInputChange}
          className="bg-accent border-border focus:border-primary focus:ring-primary"
        />
      </div>

      {/* Phone Number */}
      <div className="space-y-2">
        <Label
          htmlFor="phone"
          className="flex items-center gap-2 text-foreground font-medium"
        >
          <Phone className="h-4 w-4 text-primary" />
          Nomor HP <span className="text-destructive">*</span>
        </Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          placeholder="Contoh: 081234567890"
          value={formData.phone}
          onChange={handleInputChange}
          className="bg-accent border-border focus:border-primary focus:ring-primary"
        />
      </div>

      {/* Position */}
      <div className="space-y-2">
        <Label
          htmlFor="position"
          className="flex items-center gap-2 text-foreground font-medium"
        >
          <Briefcase className="h-4 w-4 text-primary" />
          Posisi yang Dilamar <span className="text-destructive">*</span>
        </Label>
        <Select
          value={formData.position}
          onValueChange={(value) =>
            setFormData((prev) => ({ ...prev, position: value }))
          }
        >
          <SelectTrigger className="bg-accent border-border focus:border-primary focus:ring-primary">
            <SelectValue placeholder="Pilih posisi yang dilamar" />
          </SelectTrigger>
          <SelectContent>
            {positions.map((position) => (
              <SelectItem key={position} value={position}>
                {position}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* CV Upload */}
      <div className="space-y-2">
        <Label
          htmlFor="cv"
          className="flex items-center gap-2 text-foreground font-medium"
        >
          <FileText className="h-4 w-4 text-primary" />
          Upload CV <span className="text-destructive">*</span>
        </Label>
        <div className="relative">
          <input
            id="cv"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => handleFileChange(e, "cv")}
            className="hidden"
          />
          <label
            htmlFor="cv"
            className="flex items-center justify-center gap-3 w-full p-4 border-2 border-dashed border-border rounded-lg cursor-pointer bg-accent hover:bg-muted/20 hover:border-primary transition-all duration-200"
          >
            {cvFile ? (
              <div className="flex items-center gap-2 text-primary">
                <CheckCircle className="h-5 w-5" />
                <span className="font-medium">{cvFile.name}</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Upload className="h-5 w-5" />
                <span>Klik untuk upload CV (PDF, DOC, DOCX)</span>
              </div>
            )}
          </label>
        </div>
      </div>

      {/* Biodata Upload */}
      <div className="space-y-2">
        <Label
          htmlFor="biodata"
          className="flex items-center gap-2 text-foreground font-medium"
        >
          <FileText className="h-4 w-4 text-primary" />
          Upload Biodata Lengkap <span className="text-destructive">*</span>
        </Label>
        <div className="relative">
          <input
            id="biodata"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => handleFileChange(e, "biodata")}
            className="hidden"
          />
          <label
            htmlFor="biodata"
            className="flex items-center justify-center gap-3 w-full p-4 border-2 border-dashed border-border rounded-lg cursor-pointer bg-accent hover:bg-muted/20 hover:border-primary transition-all duration-200"
          >
            {biodataFile ? (
              <div className="flex items-center gap-2 text-primary">
                <CheckCircle className="h-5 w-5" />
                <span className="font-medium">{biodataFile.name}</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Upload className="h-5 w-5" />
                <span>Klik untuk upload biodata (PDF, DOC, DOCX)</span>
              </div>
            )}
          </label>
        </div>
      </div>

      {/* Portfolio Link */}
      <div className="space-y-2">
        <Label
          htmlFor="portfolioLink"
          className="flex items-center gap-2 text-foreground font-medium"
        >
          <Link className="h-4 w-4 text-primary" />
          Link Portofolio{" "}
        </Label>
        <Input
          id="portfolioLink"
          name="portfolioLink"
          type="url"
          placeholder="https://portofolio-anda.com"
          value={formData.portfolioLink}
          onChange={handleInputChange}
          className="bg-accent border-border focus:border-primary focus:ring-primary"
        />
        <p className="text-sm text-muted-foreground">
          Opsional: LinkedIn, GitHub, Website pribadi, dll.
        </p>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-12 text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 shadow-md hover:shadow-lg"
      >
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <div className="h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
            Mengirim Lamaran...
          </span>
        ) : (
          "Kirim Lamaran"
        )}
      </Button>
    </form>
  );
}
