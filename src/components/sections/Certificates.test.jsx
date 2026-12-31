import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

import Certificates from "./Certificates";
import { certificates, featuredCertificates } from "../../data/certificatesData";

beforeAll(() => {
    vi.stubGlobal(
        "IntersectionObserver",
        class {
            constructor(callback) {
                this.callback = callback;
            }

            observe(target) {
                this.callback([{ isIntersecting: true, intersectionRatio: 1, target }], this);
            }

            unobserve() {}

            disconnect() {}
        }
    );
});

afterAll(() => {
    vi.unstubAllGlobals();
});

describe("certificate previews", () => {
    it("shows original PDF documents for featured certificates", () => {
        render(<Certificates />);

        featuredCertificates.forEach((certificate) => {
            expect(
                screen.getByTitle(`${certificate.title} certificate PDF`)
            ).toHaveAttribute("src", certificate.file);
        });
    });

    it("opens the selected certificate PDF in the in-page preview", () => {
        const certificate = certificates.find(
            (item) => !featuredCertificates.includes(item)
        );
        render(<Certificates />);

        fireEvent.click(screen.getByRole("button", { name: "View all" }));
        fireEvent.click(
            screen.getByRole("button", {
                name: `Preview ${certificate.title} PDF`,
            })
        );

        const dialog = screen.getByRole("dialog", { name: certificate.title });
        expect(
            within(dialog).getByTitle(`${certificate.title} certificate PDF`)
        ).toHaveAttribute("src", certificate.file);
        expect(
            within(dialog).getByRole("link", {
                name: `Verify ${certificate.title}`,
            })
        ).toHaveAttribute("href", certificate.verifyUrl);

        fireEvent.click(
            within(dialog).getByRole("button", { name: "Close certificate preview" })
        );
        expect(document.body.style.overflow).toBe("");
    });
});
