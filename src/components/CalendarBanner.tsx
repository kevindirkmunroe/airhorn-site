
import './calendarBanner.css'

const CALENDAR_URL = 'https://calendar.airhorn.events'

export default function CalendarBanner() {
    return (
        <section className="calendarBanner">
            <div className="container calendarBannerGrid">

                <div className="calendarBannerContent">
                    <div className="calendarEyebrow">
                        NEW • THE AIRHORN EVENTS CALENDAR
                    </div>

                    <h2>The Bay Area is happening.</h2>

                    <p>
                        Discover local events, updated directly by
                        the people making them happen.
                    </p>

                    <div className="calendarCategories">
                        <span>🎙️ Comedy</span>
                        <span>🎵 Live Music</span>
                        <span>🍷 Food & Drink</span>
                    </div>
                </div>

                <div className="calendarBannerActions">
                    <a
                        className="btn calendarBtn"
                        href={CALENDAR_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Explore Bay Area Events ↗
                    </a>

                    <span className="calendarTagline">
            Local events. Straight from the source.
          </span>
                </div>

            </div>
        </section>
    )
}
