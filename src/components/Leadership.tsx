
import { useEffect, useRef, useState } from "react";
import {
  leadershipData,
  volunteeringData,
} from "./leadershipData";
import "./Leadership.css";

type EventItem = {
  title: string;
  role: string;
  description: string;
  photos: string[];
};

const tabs = [
  "IEEE IAS",
  "MS Club",
  "Volunteering",
];

/* Photo Carousel */

function PhotoCarousel({
  photos,
  title,
  onView,
}: {
  photos: string[];
  title: string;
  onView: (photo: string) => void;
}) {
  const [index, setIndex] = useState(0);
  const touchStart = useRef(0);

  function changePhoto(direction: number) {
    setIndex((current) =>
      (current + direction + photos.length) % photos.length
    );
  }

  return (
    <div className="showcase-photo-carousel">

      <div
        className="showcase-photo-frame"
        onTouchStart={(e) => {
          touchStart.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const distance =
            touchStart.current -
            e.changedTouches[0].clientX;

          if (Math.abs(distance) > 50) {
            changePhoto(distance > 0 ? 1 : -1);
          }
        }}
      >
        <div
          className="showcase-photo-track"
          style={{
            transform: `translateX(-${index * 100}%)`,
          }}
        >
          {photos.map((photo, i) => (
            <button
              key={photo}
              type="button"
              className="showcase-photo-slide"
              onClick={() => onView(photo)}
              aria-label={`Enlarge ${title} photo ${i + 1}`}
              tabIndex={i === index ? 0 : -1}
            >
              <img
                src={photo}
                alt={`${title} - Photo ${i + 1}`}
                loading="lazy"
              />
            </button>
          ))}
        </div>

        {photos.length > 1 && (
          <>
            <button
              type="button"
              className="photo-arrow photo-prev"
              onClick={() => changePhoto(-1)}
              aria-label="Previous photograph"
            >
              ‹
            </button>

            <button
              type="button"
              className="photo-arrow photo-next"
              onClick={() => changePhoto(1)}
              aria-label="Next photograph"
            >
              ›
            </button>
          </>
        )}
      </div>

      {photos.length > 1 && (
        <div className="photo-indicators">
          {photos.map((_, i) => (
            <button
              key={i}
              type="button"
              className={
                index === i
                  ? "photo-dot active"
                  : "photo-dot"
              }
              onClick={() => setIndex(i)}
              aria-label={`Show photograph ${i + 1}`}
              aria-pressed={index === i}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* Individual Event Card */

function EventCard({
  event,
  onOpen,
}: {
  event: EventItem;
  onOpen: (event: EventItem) => void;
}) {
  return (
    <button
      type="button"
      className="showcase-event-card"
      onClick={() => onOpen(event)}
    >
      <div className="showcase-event-image">
        <img
          src={event.photos[0]}
          alt={event.title}
          loading="lazy"
        />
      </div>

      <div className="showcase-event-content">
        <h4>{event.title}</h4>
        <p>{event.role}</p>

        <div className="showcase-event-link">
          <span>View Experience</span>
          <span aria-hidden="true">↗</span>
        </div>
      </div>
    </button>
  );
}

/* Accessible Popup Window */

function Popup({
  children,
  onClose,
  label,
  className = "",
}: {
  children: React.ReactNode;
  onClose: () => void;
  label: string;
  className?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={`showcase-popup ${className}`}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="showcase-popup-inner">
        <button
          type="button"
          className="popup-close"
          onClick={onClose}
          aria-label="Close popup"
        >
          ×
        </button>

        {children}
      </div>
    </dialog>
  );
}

/* Main Leadership Section */

export default function Leadership() {
  const [activeTab, setActiveTab] = useState(0);

  const [selectedEvent, setSelectedEvent] =
    useState<EventItem | null>(null);

  const [fullImage, setFullImage] =
    useState<string | null>(null);

  const touchStart = useRef(0);

  const activeClub =
    activeTab < 2
      ? leadershipData[activeTab]
      : null;

  function changeTab(direction: number) {
    setActiveTab((current) =>
      (current + direction + tabs.length) % tabs.length
    );
  }

  return (
    <section
      id="leadership"
      className="leadership-showcase"
    >

      {/* Section Heading */}

      <div className="showcase-heading">
        <p className="section-label">
          BEYOND TECHNOLOGY
        </p>

        <h2 className="section-title">
          Leadership & <span>Engagement.</span>
        </h2>

        <p className="showcase-intro">
          Building meaningful experiences through
          leadership, collaboration, and active
          community involvement.
        </p>
      </div>

      {/* Organization Navigation */}

      <div className="showcase-tabs">
        {tabs.map((tab, index) => (
          <button
            key={tab}
            type="button"
            className={
              activeTab === index
                ? "showcase-tab active"
                : "showcase-tab"
            }
            onClick={() => setActiveTab(index)}
            aria-pressed={activeTab === index}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Sliding Content */}

      <div
        className="showcase-slider"
        onTouchStart={(e) => {
          touchStart.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const target = e.target as HTMLElement;

          if (target.closest(".showcase-photo-carousel")) {
            return;
          }

          const distance =
            touchStart.current -
            e.changedTouches[0].clientX;

          if (Math.abs(distance) > 65) {
            changeTab(distance > 0 ? 1 : -1);
          }
        }}
      >
        <div
          key={activeTab}
          className="showcase-slide"
        >

          {/* Executive Leadership */}

          {activeClub && (
            <>
              <div className="showcase-club-card">

                <div className="showcase-club-info">

                  <p className="showcase-university">
                    {activeClub.university}
                  </p>

                  <h3>
                    {activeClub.organization}
                  </h3>

                  <div className="showcase-position">
                    <span>Current Position</span>

                    <h4>{activeClub.position}</h4>

                    <p>{activeClub.duration}</p>
                  </div>

                  {activeClub.previousPosition && (
                    <div className="showcase-previous">
                      <span>Previous Position</span>

                      <h4>
                        {activeClub.previousPosition}
                      </h4>

                      <p>
                        {activeClub.previousDuration}
                      </p>
                    </div>
                  )}
                </div>

                <PhotoCarousel
                  photos={activeClub.appointmentPhotos}
                  title={activeClub.organization}
                  onView={setFullImage}
                />

              </div>

              <div className="showcase-events-heading">
                <h3>Events & Contributions</h3>

                <span>
                  {activeClub.events.length} Experiences
                </span>
              </div>

              <div className="showcase-events-grid">
                {activeClub.events.map((event) => (
                  <EventCard
                    key={event.title}
                    event={event}
                    onOpen={setSelectedEvent}
                  />
                ))}
              </div>
            </>
          )}

          {/* Volunteering & Other Engagements */}

          {activeTab === 2 && (
            <div className="showcase-volunteering">

              <h3>
                Volunteering & Other Engagements
              </h3>

              <p className="showcase-intro">
                Contributing to university initiatives
                and community activities beyond my
                executive roles.
              </p>

              {volunteeringData.map((group) => (
                <div
                  key={group.organization}
                  className="showcase-community-group"
                >
                  <h4>{group.organization}</h4>

                  <div className="showcase-events-grid">
                    {group.events.map((event) => (
                      <EventCard
                        key={event.title}
                        event={event}
                        onOpen={setSelectedEvent}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>

      {/* Main Slide Controls */}

      <div className="showcase-navigation">

        <button
          type="button"
          className="showcase-nav-arrow"
          onClick={() => changeTab(-1)}
          aria-label="Previous organization"
        >
          ←
        </button>

        <div className="showcase-pagination">
          {tabs.map((tab, index) => (
            <button
              key={tab}
              type="button"
              className={
                activeTab === index
                  ? "showcase-page-dot active"
                  : "showcase-page-dot"
              }
              onClick={() => setActiveTab(index)}
              aria-label={`Show ${tab}`}
              aria-pressed={activeTab === index}
            />
          ))}
        </div>

        <button
          type="button"
          className="showcase-nav-arrow"
          onClick={() => changeTab(1)}
          aria-label="Next organization"
        >
          →
        </button>

      </div>

      {/* Event Details Popup */}

      {selectedEvent && (
        <Popup
          label={selectedEvent.title}
          onClose={() => setSelectedEvent(null)}
        >
          <PhotoCarousel
            key={selectedEvent.title}
            photos={selectedEvent.photos}
            title={selectedEvent.title}
            onView={setFullImage}
          />

          <div className="popup-event-content">

            <h3>{selectedEvent.title}</h3>

            <p className="popup-event-role">
              {selectedEvent.role}
            </p>

            <p className="popup-event-description">
              {selectedEvent.description}
            </p>

          </div>
        </Popup>
      )}

      {/* Full-screen Image Viewer */}

      {fullImage && (
        <Popup
          label="Full-size photograph"
          className="showcase-lightbox"
          onClose={() => setFullImage(null)}
        >
          <img
            src={fullImage}
            alt="Leadership experience photograph"
            className="lightbox-image"
          />
        </Popup>
      )}

    </section>
  );
}
