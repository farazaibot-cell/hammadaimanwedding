const config = {
    couple: {
        names: "Hammad\n&\nAman",
        fullName1: "Hammad Nawaz",
        fullName2: "Dr. Aman Fatima"
    },
    copy: {
        // Shown only on the "barat" and "full" editions (see js/main.js), matching
        // the physical card set where this blessing accompanies the Barat card.
        blessing: "In the name of Allah\nThe Most Beneficent, The Most Merciful.\n\nO Allah, guide this marriage to the best of understandings, happiness, prosperity & success\n- Ameen.",
        // Rendered via innerHTML (see main.js), so the phone number can be a
        // real tap-to-call link - raw <a> markup here, not a formatCardText
        // marker, since this is a one-off rather than a reusable style.
        closing: "With best compliments from all relatives and friends\n<a href=\"tel:+917860786132\" class=\"closing-phone\">7860786132</a>"
    },
    // Master list of all possible events. Each event carries its own invitation
    // card(s) (transcribed from the physical cards), shown only when that event
    // is included in the current link edition - see allowedEvents in js/main.js.
    events: {
        "ijtema": {
            id: "ijtema",
            title: "Ijtema",
            date: "20th December 2026",
            time: "7:30 PM", // Standardized time format
            targetDate: "2026-12-20T19:30:00+05:30",
            venueTitle: "Ijtema",
            venueName: "Community Hall, Palm Spring Apartments",
            venueAddress: "PS Group, Flat 9B, New Tangra Rd, Near Beijing Restaurant, Kolkata",
            mapLink: "https://share.google/yLj2hS1xujwpTZUh4",
            cards: [
                {
                    type: "invitation",
                    body: "Mrs. Farah Naz\ncordially invites you to join us for\n\n**Ijtema**\nInsha Allah\non 20th December 2026\nafter Namaz-e-Maghrib\n\n\n__followed by dinner__\n\n\nat Community Hall, Palm Spring\nPS Group, Kolkata\n\n~~Ladies only~~"
                }
            ]
        },
        "barat": {
            id: "barat",
            title: "Barat",
            date: "23rd December 2026",
            time: "7:30 PM",
            targetDate: "2026-12-23T19:30:00+05:30",
            venueTitle: "Barat",
            venueName: "Myrah Banquet",
            venueAddress: "Prasad Square, 164, AJC Bose Rd, Entally, Kolkata",
            mapLink: "https://share.google/eqG40KCgWDRZpAHOS",
            cards: [
                {
                    type: "programme",
                    label: "Programme",
                    body: "**Barat**\nInsha Allah\n\nReception of Barat\nfrom Palm Spring\n\nDate: 23rd December 2026\nVenue: Myrah Banquet, Prasad Square\nTime: 7:30 PM\n\n__followed by dinner__\n\n\nRukhsati: 11:00 PM"
                }
            ]
        },
        "walima": {
            id: "walima",
            title: "Walima",
            date: "24th December 2026",
            time: "8:00 PM", // Standardized time format
            targetDate: "2026-12-24T20:00:00+05:30",
            venueTitle: "Walima",
            venueName: "Celebration Banquet",
            venueAddress: "6th floor, Aurora Waterfront Ncsm Guest House, GN Block, Sector V, Bidhannagar, Kolkata",
            mapLink: "https://share.google/MrHb02o1rq696AcRD",
            cards: [
                {
                    type: "invitation",
                    body: "In the name of Allah\nThe Most Beneficent, The Most Merciful.\n\nBegum Haji (Late) Shahnawaz Akhtar\n~~(MG 6/32 KDA Colony Jajmau Kanpur)~~\nrequests the pleasure of your company on the\nauspicious occasion of Walima of her son\n\n\n**Hammad Nawaz**\n(S/O. Mrs. Farah Naz & Haji (Late) Shahnawaz Akhtar)\n\n\nwith\n\n\n**Dr. Aman Fatima**\n(D/O Mrs. Shaheen Fatma & Late Md Arif)"
                },
                {
                    // No showCompliments here - the dedicated Closing section
                    // already shows "With best compliments..." right after
                    // this card, so repeating it here read as redundant.
                    type: "programme",
                    label: "Programme",
                    body: "**Walima**\nInsha Allah\n\nDate: 24th December 2026\n\nVenue: Celebration Banquet, Aurora Waterfront\n\nTime: 8:00 PM\n\n\n__followed by dinner__"
                }
            ]
        }
    }
};
