import site from "../../data/site.json";
import QrCode from "../widgets/QrCode.client";
import MapEmbed from "../widgets/MapEmbed.client";

export default function CTA() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="bg-white rounded-2xl p-6 shadow-soft card-hover">
        <p className="text-gray-600">Want a real estate website like this?</p>
        <h3 className="text-xl font-semibold mt-1">Contact ElixCode about your website</h3>
        <div className="mt-4 text-gray-700 grid gap-1">
          <p>This demonstration does not accept property enquiries or arrange viewings.</p>
          <p><a className="underline font-medium" href="https://elixcode.com/quote?service=website-design">Request a website project quote</a></p>
          <p><strong>Phone:</strong> <a className="underline" href="tel:+27695877199">+27 69 587 7199</a></p>
          <p><strong>WhatsApp:</strong> <a className="underline" href="https://wa.me/27695877199?text=Hi%20ElixCode%2C%20I%27d%20like%20to%20discuss%20a%20real%20estate%20website.">Discuss a website project</a></p>
          <p><strong>Email:</strong> <a className="underline" href="mailto:elixcode@outlook.com?subject=Real%20estate%20website%20project">elixcode@outlook.com</a></p>
        </div>
        <div className="mt-6">
          <QrCode value={site.org.domain + site.routes.listingsRoot} />
        </div>
      </div>
      <div>
        <p className="mb-3 text-sm text-gray-600">Illustrative location: Gqeberha (Port Elizabeth). This is not an ElixCode office location.</p>
        <MapEmbed
          embedSrc={site.contact.mapEmbedSrc}
          query="Gqeberha (Port Elizabeth), South Africa"
          title="Illustrative location — Gqeberha"
          className="w-full"
        />
      </div>
    </div>
  )
}
