export default function SocialLinks() {
    const links = [
      { name: "GitHub", url: "https://github.com/yourusername" },
      { name: "LinkedIn", url: "https://linkedin.com/in/yourusername" },
      { name: "Twitter", url: "https://twitter.com/yourusername" },
    ];
  
    return (
      <section>
        <h2 className="text-2xl font-semibold mb-2">Social Links</h2>
        <ul className="flex gap-4">
          {links.map((link, index) => (
            <li key={index}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </section>
    );
  }
  