import React, { Dispatch, SetStateAction, useContext } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { CurrentModuleContext } from 'src/shared/context/CurrentModuleContext';
import { useMealBasicInfoSlicers } from 'src/shared/hooks/useMealBasicInfoSlicers';
import { defaultMealTime } from 'src/shared/Consts';

const timeFormat = 'HH:mm';

const toDayjs = (time: string | null | undefined): Dayjs => {
  const [hours, minutes] = (time || defaultMealTime).split(':').map(Number);
  return dayjs().hour(hours).minute(minutes).second(0).millisecond(0);
};

function MealTimePicker({ time, setMealContainerTouched }: { time: string; setMealContainerTouched: Dispatch<SetStateAction<boolean>> }) {
  const currentModuleContext = useContext(CurrentModuleContext);
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { changeTime } = useMealBasicInfoSlicers(currentModuleContext.currentModule);

  const handleChange = (value: Dayjs | null) => {
    if (value && value.isValid()) {
      dispatch(changeTime(value.format(timeFormat)));
    }
  };

  return (
    <div style={{ width: '18%', marginRight: '10px' }}>
      <TimePicker
        label={t('mealBuilder.titles.time')}
        value={toDayjs(time)}
        onChange={handleChange}
        onOpen={() => setMealContainerTouched(true)}
        ampm={false}
        format={timeFormat}
        views={['hours', 'minutes']}
        slotProps={{ textField: { fullWidth: true } }}
      />
    </div>
  );
}

export default MealTimePicker;
