import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold text-card-foreground mb-4">LayOver</h3>
            <p className="text-muted-foreground text-pretty">
              Building ideas into reality with smart solutions in AI, E-Commerce, and Digital Services.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-card-foreground mb-4">Services</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>Website Development</li>
              <li>E-Commerce Solutions</li>
              <li>AI Integration</li>
              <li>Digital Marketing</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-card-foreground mb-4">Company</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#about" className="hover:text-card-foreground">About Us</a></li>
              <li><a href="#team" className="hover:text-card-foreground">Our Team</a></li>
              <li><a href="#careers" className="hover:text-card-foreground">Careers</a></li>
              <li><a href="#contact" className="hover:text-card-foreground">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-card-foreground mb-4">Connect</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="https://linkedin.com" target="_blank" className="hover:text-card-foreground">LinkedIn</a></li>
              <li><a href="https://twitter.com" target="_blank" className="hover:text-card-foreground">Twitter</a></li>
              <li><a href="https://github.com" target="_blank" className="hover:text-card-foreground">GitHub</a></li>
              <li><a href="mailto:hello@LayOver.com" className="hover:text-card-foreground">Email</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground">© 2025 LayOver. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
