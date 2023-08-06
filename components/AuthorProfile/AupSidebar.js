import { Popover } from "@headlessui/react";
import { useMemo } from "react";

const AupSidebar = ({ user }) => {
  const joined = useMemo(
    () =>
      new Date(user.joinedAt).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      }),
    [user]
  );
  return (
    <div className="col-lg-3">
      <div className="author_detail__info">
        <div className="copy__bord">
          <span>#{user.number}</span>
          <Popover className={"relative"}>
            {({ close, open }) => (
              <>
                <Popover.Button
                  onClick={() => {
                    navigator.clipboard.writeText(user.address).then(() => {
                      setTimeout(close, 1000);
                    });
                  }}
                  disabled={open}
                >
                  0x{user.address.slice(0, 4)}...{user.address.slice(-4)}
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5.80388 13.2632H3.5941C1.28115 13.2632 0 11.9967 0 9.68638V3.57677C0 1.27497 1.27255 0 3.5941 0H7.52354C9.83649 0 11.1176 1.26642 11.1176 3.57677C11.1176 3.92761 10.8253 4.21854 10.4728 4.21854C10.1202 4.21854 9.8279 3.92761 9.8279 3.57677C9.8279 1.96808 9.14003 1.28353 7.52354 1.28353H3.5941C1.97762 1.28353 1.28975 1.96808 1.28975 3.57677V9.68638C1.28975 11.2951 1.97762 11.9796 3.5941 11.9796H5.80388C6.15641 11.9796 6.44875 12.2706 6.44875 12.6214C6.44875 12.9722 6.15641 13.2632 5.80388 13.2632Z"
                      fill="currentColor"
                    />
                    <path
                      d="M11.8705 14H9.54195C8.17131 14 7.41211 13.1959 7.41211 11.729V7.84992C7.41211 6.38846 8.16622 5.57895 9.54195 5.57895H11.8705C13.2411 5.57895 14.0003 6.38302 14.0003 7.84992V11.729C14.0003 13.1959 13.2462 14 11.8705 14ZM9.54195 6.39389C8.58403 6.39389 8.17641 6.82852 8.17641 7.84992V11.729C8.17641 12.7504 8.58403 13.1851 9.54195 13.1851H11.8705C12.8284 13.1851 13.236 12.7504 13.236 11.729V7.84992C13.236 6.82852 12.8284 6.39389 11.8705 6.39389H9.54195Z"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="0.5"
                    />
                  </svg>
                </Popover.Button>
                <Popover.Panel className="absolute right-0 mt-2 bg-white rounded-lg border shadow-md p-2 text-sm text-neutral-600">
                  copied!
                </Popover.Panel>
              </>
            )}
          </Popover>
        </div>

        <h3 className="author__name">{user.name}</h3>
        {(user?.twitter || user?.instagram) && (
          <h6 className="author__username">
            @{user?.twitter ?? user?.instagram}
          </h6>
        )}

        <ul className="author_social__links">
          {user?.twitter && (
            <li>
              <a className="social__link">
                <img
                  src="/images/icons/twitter-color.svg"
                  alt=""
                  className="social__icon"
                />
                <span>@{user.twitter}</span>{" "}
              </a>
            </li>
          )}
          {user?.instagram && (
            <li>
              <a className="social__link">
                <img
                  src="/images/icons/insta-color.svg"
                  alt=""
                  className="social__icon"
                />{" "}
                <span>@{user.instagram}</span>
              </a>
            </li>
          )}
          {user?.website && (
            <li>
              <a className="social__link">
                <img
                  src="/images/icons/web-color.svg"
                  alt=""
                  className="social__icon"
                />
                <span>{user.website}</span>
              </a>
            </li>
          )}
        </ul>

        <div className="join__date">
          <strong>Joined</strong>
          <span>{joined}</span>
        </div>
      </div>
    </div>
  );
};

export default AupSidebar;
