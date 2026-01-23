import { Header } from "@/components/Header";
import { JobApplicationForm } from "@/components/JobApplicationForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Users, Star } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8 md:py-12">
        {/* Hero Section */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Karir di PT FILARD MUSSON SYSTEM
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Kami mencari talenta terbaik untuk bergabung dengan tim kami. 
            Lengkapi formulir di bawah ini untuk memulai perjalanan karir Anda.
          </p>
        </div>

        {/* Benefits Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-sm border border-border">
            <div className="p-3 bg-primary/10 rounded-full mb-4">
              <Briefcase className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Karir Berkembang</h3>
            <p className="text-muted-foreground text-sm">
              Kesempatan untuk berkembang dan meningkatkan skill profesional Anda
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-sm border border-border">
            <div className="p-3 bg-primary/10 rounded-full mb-4">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Tim Solid</h3>
            <p className="text-muted-foreground text-sm">
              Bergabung dengan tim yang suportif dan kolaboratif
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-sm border border-border">
            <div className="p-3 bg-primary/10 rounded-full mb-4">
              <Star className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Benefit Menarik</h3>
            <p className="text-muted-foreground text-sm">
              Paket kompensasi kompetitif dan benefit kesejahteraan
            </p>
          </div>
        </div>

        {/* Application Form Card */}
        <Card className="max-w-2xl mx-auto shadow-xl border-border">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-2xl text-foreground">Form Lamaran Kerja</CardTitle>
            <CardDescription className="text-muted-foreground">
              Silakan lengkapi data diri Anda dengan benar
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <JobApplicationForm />
          </CardContent>
        </Card>

        {/* Footer */}
        <footer className="mt-16 text-center text-muted-foreground text-sm">
          <p>© 2024 PT FILARD MUSSON SYSTEM. All rights reserved.</p>
          <p className="mt-2">
            Hubungi kami: hr@filardmusson.com | +62 21 1234 5678
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Index;
