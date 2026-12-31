import React, { useState } from 'react';
import { book } from '@/components/roadrunner/bookStore';
import ShiftCheck from '@/components/roadrunner/trucks/ShiftCheck';
import QuickWagon from '@/components/roadrunner/trucks/QuickWagon';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function CabWalkaround({ vehicles, preferredId }) {
  const { t } = useRoadrunnerLanguage();
  const [selected, setSelected] = useState(preferredId || (vehicles.length === 1 ? vehicles[0].id : ''));
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const vehicle = vehicles.find((item) => item.id === selected);
  const add = (data) => {
    try { setSelected(book.RoadrunnerVehicle.create(data).id); setError(''); }
    catch (failure) { setError(failure.message || t('That did not save. Try it again.')); }
  };
  const stamp = (next) => {
    try {
      book.RoadrunnerVehicle.update(vehicle.id, { checks: next.checks, defects: next.defects });
      setError('');
      setNotice(t('Walk-round saved on this device.'));
      return true;
    } catch (failure) {
      setError(failure.message || t('That did not save. Try it again.'));
      return false;
    }
  };
  return <div className="rr-cab-form">
    {vehicles.length > 0 && <label>{t('choose a wagon to check')}<select className="rr-cab-picker" value={selected} onChange={(event) => { setSelected(event.target.value); setNotice(''); setError(''); }}>
      <option value="">{t('choose a wagon to check')}</option>
      {vehicles.map((item) => <option key={item.id} value={item.id}>{item.reg || item.name}</option>)}
      <option value="new">{t('add a wagon')}</option>
    </select></label>}
    {(!vehicles.length || selected === 'new') && <QuickWagon onPut={add} />}
    {vehicle && <ShiftCheck key={vehicle.id} vehicle={vehicle} onStamp={stamp} />}
    {notice && <p role="status" className="rr-cab-help">{notice}</p>}
    {error && <p role="alert" className="rr-cab-error">{error}</p>}
  </div>;
}