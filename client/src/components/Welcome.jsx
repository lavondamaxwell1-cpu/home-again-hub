// Welcome.jsx — Home Again Hub home-page section
// What this does: shows the hero picture, purpose, mission, and
// why-this-exists text at the top of the Directory page, above the
// search box. App.jsx stays untouched — Directory.jsx renders <Welcome />.

import { Link } from "react-router-dom";

export default function Welcome() {
  return (
    <section className="bg-[#123332] text-white rounded-2xl overflow-hidden mb-6">
      <img
        src="/hero.webp"
        alt="A woman walking through an open gate into morning light"
        className="w-full h-52 md:h-64 object-cover"
      />
      <div className="px-6 py-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-3">
          Coming home is hard. Finding help shouldn&rsquo;t be.
        </h1>

        <p className="mb-4 text-emerald-50">
          Home Again Hub is a free directory of reentry resources across South
          Carolina &mdash; housing, jobs and training, food, ID and documents,
          legal help, transportation, health care, and support &mdash; gathered
          in one place for people coming home from incarceration, and for the
          families and mentors who walk with them.
        </p>

        <p className="mb-4 text-emerald-50">
          <span className="font-semibold text-amber-300">
            Our mission is simple:
          </span>{" "}
          make the first days home a little less overwhelming by putting
          trustworthy, local help within easy reach &mdash; no judgment, no
          cost, no runaround.
        </p>

        <p className="mb-5 text-emerald-50">
          Home Again Hub was built by someone who has made this journey herself.
          She learned firsthand how scattered the help can be &mdash; a phone
          number here, a flyer there, a door that only opens if you already know
          to knock. This hub brings it together, city by city, so the next
          person coming home doesn&rsquo;t have to hunt for it alone.
        </p>

        <p className="text-sm text-emerald-100">
          158 resources across 12 South Carolina cities, plus statewide services
          like SC 211 and SC Works. Know a resource we&rsquo;re missing?{" "}
          <Link
            to="/suggest"
            className="underline font-semibold text-amber-300"
          >
            Suggest it
          </Link>{" "}
          &mdash; every listing helps the next person home.
        </p>
      </div>
    </section>
  );
}

