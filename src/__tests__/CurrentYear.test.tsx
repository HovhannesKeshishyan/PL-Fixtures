import {act} from "react";
import {hydrateRoot} from "react-dom/client";
import {renderToString} from "react-dom/server";
import {afterEach, describe, expect, it, vi} from "vitest";

import {CurrentYear} from "@/widgets/footer/ui/CurrentYear";

describe("CurrentYear", () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    it("should replace a stale server year with the client year without a hydration error", async () => {
        vi.useFakeTimers({toFake: ["Date"]});
        vi.setSystemTime(new Date(2027, 0, 1));

        const container = document.createElement("div");
        container.innerHTML = renderToString(<CurrentYear serverYear={2026}/>);
        expect(container.textContent).toBe("2026");

        const onRecoverableError = vi.fn();
        const root = await act(async () =>
            hydrateRoot(container, <CurrentYear serverYear={2026}/>, {onRecoverableError})
        );

        expect(container.textContent).toBe("2027");
        expect(onRecoverableError).not.toHaveBeenCalled();
        act(() => root.unmount());
    });
});
