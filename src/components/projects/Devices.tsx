import type { Picture } from '../../lib/images';
import { DesktopPlaceholder, PhonePlaceholder, type PlaceholderKind } from './Placeholders';
import './devices.css';

export interface Screens {
  desktop?: Picture;
  phone?: Picture;
}

interface Props {
  title: string;
  screens: Screens;
  placeholder: PlaceholderKind;
}

/**
 * A browser window with a phone in front. Each shows its screenshot when there is one.
 * With a desktop screenshot only, the phone is left out.
 */
export default function Devices({ title, screens, placeholder }: Props) {
  const { desktop, phone } = screens;
  const showPhone = phone || !desktop;

  return (
    <div className="devices">
      <div className="device-browser">
        <div className="device-bar">
          <i />
          <i />
          <i />
        </div>
        <div className="device-screen">
          {desktop ? <img {...desktop} alt={`${title} on a computer`} /> : <DesktopPlaceholder kind={placeholder} />}
        </div>
      </div>
      {showPhone && (
        <div className="device-phone">
          <div className="device-screen">
            {phone ? <img {...phone} alt={`${title} on a phone`} /> : <PhonePlaceholder kind={placeholder} />}
          </div>
        </div>
      )}
    </div>
  );
}
