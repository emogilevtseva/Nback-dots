/*********** 
 * Ss *
 ***********/


// store info about the experiment session:
let expName = 'SS';  // from the Builder filename that created this script
let expInfo = {
    'participant': '',
    'session': '001',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([(- 1.0), (- 1.0), (- 1.0)]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(instruction_1RoutineBegin());
flowScheduler.add(instruction_1RoutineEachFrame());
flowScheduler.add(instruction_1RoutineEnd());
const training_sessionLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(training_sessionLoopBegin(training_sessionLoopScheduler));
flowScheduler.add(training_sessionLoopScheduler);
flowScheduler.add(training_sessionLoopEnd);




















flowScheduler.add(instruction_2RoutineBegin());
flowScheduler.add(instruction_2RoutineEachFrame());
flowScheduler.add(instruction_2RoutineEnd());
flowScheduler.add(buffering_0_2RoutineBegin());
flowScheduler.add(buffering_0_2RoutineEachFrame());
flowScheduler.add(buffering_0_2RoutineEnd());
const allrep_2nbackLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(allrep_2nbackLoopBegin(allrep_2nbackLoopScheduler));
flowScheduler.add(allrep_2nbackLoopScheduler);
flowScheduler.add(allrep_2nbackLoopEnd);






flowScheduler.add(buffering_2_3RoutineBegin());
flowScheduler.add(buffering_2_3RoutineEachFrame());
flowScheduler.add(buffering_2_3RoutineEnd());
const allrep_3nbackLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(allrep_3nbackLoopBegin(allrep_3nbackLoopScheduler));
flowScheduler.add(allrep_3nbackLoopScheduler);
flowScheduler.add(allrep_3nbackLoopEnd);






flowScheduler.add(buffering_3_4RoutineBegin());
flowScheduler.add(buffering_3_4RoutineEachFrame());
flowScheduler.add(buffering_3_4RoutineEnd());
const allrep_4nbackLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(allrep_4nbackLoopBegin(allrep_4nbackLoopScheduler));
flowScheduler.add(allrep_4nbackLoopScheduler);
flowScheduler.add(allrep_4nbackLoopEnd);






flowScheduler.add(goodbyeRoutineBegin());
flowScheduler.add(goodbyeRoutineEachFrame());
flowScheduler.add(goodbyeRoutineEnd());
flowScheduler.add(dfhgdfhgRoutineBegin());
flowScheduler.add(dfhgdfhgRoutineEachFrame());
flowScheduler.add(dfhgdfhgRoutineEnd());
flowScheduler.add(quitPsychoJS, '', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, '', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.EXP);

async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2025.2.4';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + `data/${expInfo["participant"]}_${expName}_${expInfo["date"]}`);
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}

async function experimentInit() {
  // Initialize components for Routine "instruction_1"
  instruction_1Clock = new util.Clock();
  instr_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'instr_text',
    text: 'В этом задании на экране будет появляться точка, которая каждый раз перемещается в одно из нескольких возможных мест. Ваша задача — следить за расположением точки и запоминать последовательность её позиций.\n\nЧерез некоторое время вам нужно будет решать, совпадает ли текущее положение точки с положением, которое было несколько шагов назад. \n\nНапример:\nВ варианте "2-back" следует определить, находится ли точка в том же месте, что и два шага назад (позапрошлое);\nВ варианте "3-back" — то же самое, но с позицией три шага назад (позапозапрошлое);\nВ варианте "4-back" — с позицией четыре шага назад.\n\nНачинайте отвечать, когда точка становится красной. Отвечайте каждый раз, когда точка меняет положение.\n\nЕсли текущее положение не совпадает с тем, которое было указанное количество шагов назад, нажмите клавишу "←".\nЕсли совпадает — нажмите "→".\n\nСтарайтесь отвечать как можно быстрее и точнее. После короткой тренировки начнётся основная часть эксперимента.\nЕсли вы готовы начать тренировку, нажмите «пробел».',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  instr_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "fix"
  fixClock = new util.Clock();
  fix1 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'fix1', 
    vertices: 'cross', size:[0.08, 0.08],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: 0, 
    interpolate: true, 
  });
  
  // Initialize components for Routine "buffering_0_2"
  buffering_0_2Clock = new util.Clock();
  buffer02_txt = new visual.TextStim({
    win: psychoJS.window,
    name: 'buffer02_txt',
    text: 'с этого момента задачи:\n\n«два шага назад»\n\n(«то же место, что и позапрошлое?»)',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "test_2n"
  test_2nClock = new util.Clock();
  test_griddot_resp2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  hint_no2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'hint_no2',
    text: 'нет\n←',
    font: 'Open Sans',
    units: undefined, 
    pos: [(- 0.6), (- 0.35)], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  hint_quest2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'hint_quest2',
    text: 'как позапрошлая?',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -3.0 
  });
  
  hint_yes2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'hint_yes2',
    text: 'да\n→',
    font: 'Open Sans',
    units: undefined, 
    pos: [0.6, (- 0.35)], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -4.0 
  });
  
  // Initialize components for Routine "buffering_2_3"
  buffering_2_3Clock = new util.Clock();
  buffer23_txt = new visual.TextStim({
    win: psychoJS.window,
    name: 'buffer23_txt',
    text: 'с этого момента задачи\n\n«три шага назад»\n(«то же, что и позапозапрошлое?»)',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "test_3n"
  test_3nClock = new util.Clock();
  test_griddot_resp3 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  hint_no3 = new visual.TextStim({
    win: psychoJS.window,
    name: 'hint_no3',
    text: 'нет\n←',
    font: 'Open Sans',
    units: undefined, 
    pos: [(- 0.6), (- 0.35)], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  hint_quest3 = new visual.TextStim({
    win: psychoJS.window,
    name: 'hint_quest3',
    text: 'как позапозапрошлая?',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -3.0 
  });
  
  hint_yes3 = new visual.TextStim({
    win: psychoJS.window,
    name: 'hint_yes3',
    text: 'да\n→',
    font: 'Open Sans',
    units: undefined, 
    pos: [0.6, (- 0.35)], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -4.0 
  });
  
  // Initialize components for Routine "buffering_3_4"
  buffering_3_4Clock = new util.Clock();
  buffer34_txt = new visual.TextStim({
    win: psychoJS.window,
    name: 'buffer34_txt',
    text: 'с этого момента задачи\n\n«четыре шага назад»',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "test_4n"
  test_4nClock = new util.Clock();
  test_griddot_resp4 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  hint_no4 = new visual.TextStim({
    win: psychoJS.window,
    name: 'hint_no4',
    text: 'нет\n←',
    font: 'Open Sans',
    units: undefined, 
    pos: [(- 0.6), (- 0.35)], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  hint_yes4 = new visual.TextStim({
    win: psychoJS.window,
    name: 'hint_yes4',
    text: 'да\n→',
    font: 'Open Sans',
    units: undefined, 
    pos: [0.6, (- 0.35)], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -3.0 
  });
  
  hint_quest4 = new visual.TextStim({
    win: psychoJS.window,
    name: 'hint_quest4',
    text: 'как 4 шага назад?',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -4.0 
  });
  
  // Initialize components for Routine "test_confirm"
  test_confirmClock = new util.Clock();
  confirm_txt = new visual.TextStim({
    win: psychoJS.window,
    name: 'confirm_txt',
    text: 'Понятен ли вам принцип задания?\n\nЕсли да и вы готовы начать основную часть, нажмите "Y"\nЕсли нет и вы хотите еще раз повторить тренировку, нажмите "N"',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  confirm_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "instruction_2"
  instruction_2Clock = new util.Clock();
  instr_text_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'instr_text_2',
    text: 'Тренировка закончилась.\n\nНапоминаем, что в этом задании на экране будет появляться точка, позиции которой нужно будет запоминать. Вам нужно будет решать, совпадает ли текущее положение точки с положением, которое было несколько шагов назад. Например:\n\nВ варианте «2-back» следует определить, находится ли точка в том же месте, что и два шага назад; «3-back» — то же самое, но с позицией три шага назад; «4-back» — с позицией четыре шага назад. \n\nОтвечайте, когда точка станет красной. \nЕсли текущее положение не совпадает с тем, что было указанное количество шагов назад, нажмите клавишу "←".\nЕсли совпадает — нажмите "→".\n\nСтарайтесь отвечать как можно быстрее и точнее. После короткой тренировки начнётся основная часть эксперимента.\n\nЕсли вы все поняли и готовы начинать основную часть эксперимента, нажмите "пробел".',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  instr_resp_2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "trial_2n"
  trial_2nClock = new util.Clock();
  griddot_resp2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "timebreak"
  timebreakClock = new util.Clock();
  timeout_txt = new visual.TextStim({
    win: psychoJS.window,
    name: 'timeout_txt',
    text: 'когда вы будете готовы продолжить\n\nнажмите ПРОБЕЛ',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  timeout_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "trial_3n"
  trial_3nClock = new util.Clock();
  griddot_resp3 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "trial_4n"
  trial_4nClock = new util.Clock();
  griddot_resp4 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "goodbye"
  goodbyeClock = new util.Clock();
  bye_txt = new visual.TextStim({
    win: psychoJS.window,
    name: 'bye_txt',
    text: 'Thank you for participation!',
    font: 'Arial',
    units: 'norm', 
    pos: [0, 0], draggable: false, height: 0.1,  wrapWidth: 1.8, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "dfhgdfhg"
  dfhgdfhgClock = new util.Clock();
  text = new visual.TextStim({
    win: psychoJS.window,
    name: 'text',
    text: 'Подождите, идет запись данных...',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}

function instruction_1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'instruction_1' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    instruction_1Clock.reset();
    routineTimer.reset();
    instruction_1MaxDurationReached = false;
    // update component parameters for each repeat
    instr_resp.keys = undefined;
    instr_resp.rt = undefined;
    _instr_resp_allKeys = [];
    // Run 'Begin Routine' code from begin_setup
    import * as core from 'psychopy/core';
    Nloop = 0;
    
    psychoJS.experiment.addData('instruction_1.started', globalClock.getTime());
    instruction_1MaxDuration = null
    // keep track of which components have finished
    instruction_1Components = [];
    instruction_1Components.push(instr_text);
    instruction_1Components.push(instr_resp);
    
    instruction_1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}

function instruction_1RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'instruction_1' ---
    // get current time
    t = instruction_1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *instr_text* updates
    if (t >= 0.0 && instr_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      instr_text.tStart = t;  // (not accounting for frame time here)
      instr_text.frameNStart = frameN;  // exact frame index
      
      instr_text.setAutoDraw(true);
    }
    
    
    // if instr_text is active this frame...
    if (instr_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *instr_resp* updates
    if (t >= 0.0 && instr_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      instr_resp.tStart = t;  // (not accounting for frame time here)
      instr_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { instr_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { instr_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { instr_resp.clearEvents(); });
    }
    
    // if instr_resp is active this frame...
    if (instr_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = instr_resp.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _instr_resp_allKeys = _instr_resp_allKeys.concat(theseKeys);
      if (_instr_resp_allKeys.length > 0) {
        instr_resp.keys = _instr_resp_allKeys[_instr_resp_allKeys.length - 1].name;  // just the last key pressed
        instr_resp.rt = _instr_resp_allKeys[_instr_resp_allKeys.length - 1].rt;
        instr_resp.duration = _instr_resp_allKeys[_instr_resp_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    instruction_1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}

function instruction_1RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'instruction_1' ---
    instruction_1Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('instruction_1.stopped', globalClock.getTime());
    instr_resp.stop();
    // the Routine "instruction_1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}

function training_sessionLoopBegin(training_sessionLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    training_session = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 4, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'training_session'
    });
    psychoJS.experiment.addLoop(training_session); // add the loop to the experiment
    currentLoop = training_session;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    training_session.forEach(function() {
      snapshot = training_session.getSnapshot();
    
      training_sessionLoopScheduler.add(importConditions(snapshot));
      training_sessionLoopScheduler.add(fixRoutineBegin(snapshot));
      training_sessionLoopScheduler.add(fixRoutineEachFrame());
      training_sessionLoopScheduler.add(fixRoutineEnd(snapshot));
      training_sessionLoopScheduler.add(buffering_0_2RoutineBegin(snapshot));
      training_sessionLoopScheduler.add(buffering_0_2RoutineEachFrame());
      training_sessionLoopScheduler.add(buffering_0_2RoutineEnd(snapshot));
      const training_2nLoopScheduler = new Scheduler(psychoJS);
      training_sessionLoopScheduler.add(training_2nLoopBegin(training_2nLoopScheduler, snapshot));
      training_sessionLoopScheduler.add(training_2nLoopScheduler);
      training_sessionLoopScheduler.add(training_2nLoopEnd);
      training_sessionLoopScheduler.add(fixRoutineBegin(snapshot));
      training_sessionLoopScheduler.add(fixRoutineEachFrame());
      training_sessionLoopScheduler.add(fixRoutineEnd(snapshot));
      training_sessionLoopScheduler.add(buffering_2_3RoutineBegin(snapshot));
      training_sessionLoopScheduler.add(buffering_2_3RoutineEachFrame());
      training_sessionLoopScheduler.add(buffering_2_3RoutineEnd(snapshot));
      const training_3nLoopScheduler = new Scheduler(psychoJS);
      training_sessionLoopScheduler.add(training_3nLoopBegin(training_3nLoopScheduler, snapshot));
      training_sessionLoopScheduler.add(training_3nLoopScheduler);
      training_sessionLoopScheduler.add(training_3nLoopEnd);
      training_sessionLoopScheduler.add(fixRoutineBegin(snapshot));
      training_sessionLoopScheduler.add(fixRoutineEachFrame());
      training_sessionLoopScheduler.add(fixRoutineEnd(snapshot));
      training_sessionLoopScheduler.add(buffering_3_4RoutineBegin(snapshot));
      training_sessionLoopScheduler.add(buffering_3_4RoutineEachFrame());
      training_sessionLoopScheduler.add(buffering_3_4RoutineEnd(snapshot));
      const training_4nLoopScheduler = new Scheduler(psychoJS);
      training_sessionLoopScheduler.add(training_4nLoopBegin(training_4nLoopScheduler, snapshot));
      training_sessionLoopScheduler.add(training_4nLoopScheduler);
      training_sessionLoopScheduler.add(training_4nLoopEnd);
      training_sessionLoopScheduler.add(test_confirmRoutineBegin(snapshot));
      training_sessionLoopScheduler.add(test_confirmRoutineEachFrame());
      training_sessionLoopScheduler.add(test_confirmRoutineEnd(snapshot));
      training_sessionLoopScheduler.add(training_sessionLoopEndIteration(training_sessionLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}

function training_2nLoopBegin(training_2nLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    training_2n = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'filtered_seq_single_column_2n.csv',
      seed: undefined, name: 'training_2n'
    });
    psychoJS.experiment.addLoop(training_2n); // add the loop to the experiment
    currentLoop = training_2n;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    training_2n.forEach(function() {
      snapshot = training_2n.getSnapshot();
    
      training_2nLoopScheduler.add(importConditions(snapshot));
      training_2nLoopScheduler.add(fixRoutineBegin(snapshot));
      training_2nLoopScheduler.add(fixRoutineEachFrame());
      training_2nLoopScheduler.add(fixRoutineEnd(snapshot));
      training_2nLoopScheduler.add(test_2nRoutineBegin(snapshot));
      training_2nLoopScheduler.add(test_2nRoutineEachFrame());
      training_2nLoopScheduler.add(test_2nRoutineEnd(snapshot));
      training_2nLoopScheduler.add(training_2nLoopEndIteration(training_2nLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}

async function training_2nLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(training_2n);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}

function training_2nLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}

function training_3nLoopBegin(training_3nLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    training_3n = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'filtered_seq_single_column_3n.csv',
      seed: undefined, name: 'training_3n'
    });
    psychoJS.experiment.addLoop(training_3n); // add the loop to the experiment
    currentLoop = training_3n;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    training_3n.forEach(function() {
      snapshot = training_3n.getSnapshot();
    
      training_3nLoopScheduler.add(importConditions(snapshot));
      training_3nLoopScheduler.add(fixRoutineBegin(snapshot));
      training_3nLoopScheduler.add(fixRoutineEachFrame());
      training_3nLoopScheduler.add(fixRoutineEnd(snapshot));
      training_3nLoopScheduler.add(test_3nRoutineBegin(snapshot));
      training_3nLoopScheduler.add(test_3nRoutineEachFrame());
      training_3nLoopScheduler.add(test_3nRoutineEnd(snapshot));
      training_3nLoopScheduler.add(training_3nLoopEndIteration(training_3nLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}

async function training_3nLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(training_3n);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}

function training_3nLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}

function training_4nLoopBegin(training_4nLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    training_4n = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'filtered_seq_single_column_4n.csv',
      seed: undefined, name: 'training_4n'
    });
    psychoJS.experiment.addLoop(training_4n); // add the loop to the experiment
    currentLoop = training_4n;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    training_4n.forEach(function() {
      snapshot = training_4n.getSnapshot();
    
      training_4nLoopScheduler.add(importConditions(snapshot));
      training_4nLoopScheduler.add(fixRoutineBegin(snapshot));
      training_4nLoopScheduler.add(fixRoutineEachFrame());
      training_4nLoopScheduler.add(fixRoutineEnd(snapshot));
      training_4nLoopScheduler.add(test_4nRoutineBegin(snapshot));
      training_4nLoopScheduler.add(test_4nRoutineEachFrame());
      training_4nLoopScheduler.add(test_4nRoutineEnd(snapshot));
      training_4nLoopScheduler.add(training_4nLoopEndIteration(training_4nLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}

async function training_4nLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(training_4n);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}

function training_4nLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}

async function training_sessionLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(training_session);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}

function training_sessionLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}

function allrep_2nbackLoopBegin(allrep_2nbackLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    allrep_2nback = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 2, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'allrep_2nback'
    });
    psychoJS.experiment.addLoop(allrep_2nback); // add the loop to the experiment
    currentLoop = allrep_2nback;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    allrep_2nback.forEach(function() {
      snapshot = allrep_2nback.getSnapshot();
    
      allrep_2nbackLoopScheduler.add(importConditions(snapshot));
      const trials_2nbackLoopScheduler = new Scheduler(psychoJS);
      allrep_2nbackLoopScheduler.add(trials_2nbackLoopBegin(trials_2nbackLoopScheduler, snapshot));
      allrep_2nbackLoopScheduler.add(trials_2nbackLoopScheduler);
      allrep_2nbackLoopScheduler.add(trials_2nbackLoopEnd);
      allrep_2nbackLoopScheduler.add(timebreakRoutineBegin(snapshot));
      allrep_2nbackLoopScheduler.add(timebreakRoutineEachFrame());
      allrep_2nbackLoopScheduler.add(timebreakRoutineEnd(snapshot));
      allrep_2nbackLoopScheduler.add(allrep_2nbackLoopEndIteration(allrep_2nbackLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}

function trials_2nbackLoopBegin(trials_2nbackLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials_2nback = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'filtered_seq_single_column_2n.csv',
      seed: undefined, name: 'trials_2nback'
    });
    psychoJS.experiment.addLoop(trials_2nback); // add the loop to the experiment
    currentLoop = trials_2nback;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    trials_2nback.forEach(function() {
      snapshot = trials_2nback.getSnapshot();
    
      trials_2nbackLoopScheduler.add(importConditions(snapshot));
      trials_2nbackLoopScheduler.add(fixRoutineBegin(snapshot));
      trials_2nbackLoopScheduler.add(fixRoutineEachFrame());
      trials_2nbackLoopScheduler.add(fixRoutineEnd(snapshot));
      trials_2nbackLoopScheduler.add(trial_2nRoutineBegin(snapshot));
      trials_2nbackLoopScheduler.add(trial_2nRoutineEachFrame());
      trials_2nbackLoopScheduler.add(trial_2nRoutineEnd(snapshot));
      trials_2nbackLoopScheduler.add(trials_2nbackLoopEndIteration(trials_2nbackLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}

async function trials_2nbackLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials_2nback);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}

function trials_2nbackLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}

async function allrep_2nbackLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(allrep_2nback);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}

function allrep_2nbackLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}

function allrep_3nbackLoopBegin(allrep_3nbackLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    allrep_3nback = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 2, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'allrep_3nback'
    });
    psychoJS.experiment.addLoop(allrep_3nback); // add the loop to the experiment
    currentLoop = allrep_3nback;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    allrep_3nback.forEach(function() {
      snapshot = allrep_3nback.getSnapshot();
    
      allrep_3nbackLoopScheduler.add(importConditions(snapshot));
      const trials_3nbackLoopScheduler = new Scheduler(psychoJS);
      allrep_3nbackLoopScheduler.add(trials_3nbackLoopBegin(trials_3nbackLoopScheduler, snapshot));
      allrep_3nbackLoopScheduler.add(trials_3nbackLoopScheduler);
      allrep_3nbackLoopScheduler.add(trials_3nbackLoopEnd);
      allrep_3nbackLoopScheduler.add(timebreakRoutineBegin(snapshot));
      allrep_3nbackLoopScheduler.add(timebreakRoutineEachFrame());
      allrep_3nbackLoopScheduler.add(timebreakRoutineEnd(snapshot));
      allrep_3nbackLoopScheduler.add(allrep_3nbackLoopEndIteration(allrep_3nbackLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}

function trials_3nbackLoopBegin(trials_3nbackLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials_3nback = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'filtered_seq_single_column_3n.csv',
      seed: undefined, name: 'trials_3nback'
    });
    psychoJS.experiment.addLoop(trials_3nback); // add the loop to the experiment
    currentLoop = trials_3nback;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    trials_3nback.forEach(function() {
      snapshot = trials_3nback.getSnapshot();
    
      trials_3nbackLoopScheduler.add(importConditions(snapshot));
      trials_3nbackLoopScheduler.add(fixRoutineBegin(snapshot));
      trials_3nbackLoopScheduler.add(fixRoutineEachFrame());
      trials_3nbackLoopScheduler.add(fixRoutineEnd(snapshot));
      trials_3nbackLoopScheduler.add(trial_3nRoutineBegin(snapshot));
      trials_3nbackLoopScheduler.add(trial_3nRoutineEachFrame());
      trials_3nbackLoopScheduler.add(trial_3nRoutineEnd(snapshot));
      trials_3nbackLoopScheduler.add(trials_3nbackLoopEndIteration(trials_3nbackLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}

async function trials_3nbackLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials_3nback);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}

function trials_3nbackLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}

async function allrep_3nbackLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(allrep_3nback);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}

function allrep_3nbackLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}

function allrep_4nbackLoopBegin(allrep_4nbackLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    allrep_4nback = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 2, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'allrep_4nback'
    });
    psychoJS.experiment.addLoop(allrep_4nback); // add the loop to the experiment
    currentLoop = allrep_4nback;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    allrep_4nback.forEach(function() {
      snapshot = allrep_4nback.getSnapshot();
    
      allrep_4nbackLoopScheduler.add(importConditions(snapshot));
      const trials_4nbackLoopScheduler = new Scheduler(psychoJS);
      allrep_4nbackLoopScheduler.add(trials_4nbackLoopBegin(trials_4nbackLoopScheduler, snapshot));
      allrep_4nbackLoopScheduler.add(trials_4nbackLoopScheduler);
      allrep_4nbackLoopScheduler.add(trials_4nbackLoopEnd);
      allrep_4nbackLoopScheduler.add(timebreakRoutineBegin(snapshot));
      allrep_4nbackLoopScheduler.add(timebreakRoutineEachFrame());
      allrep_4nbackLoopScheduler.add(timebreakRoutineEnd(snapshot));
      allrep_4nbackLoopScheduler.add(allrep_4nbackLoopEndIteration(allrep_4nbackLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}

function trials_4nbackLoopBegin(trials_4nbackLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials_4nback = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'filtered_seq_single_column_4n.csv',
      seed: undefined, name: 'trials_4nback'
    });
    psychoJS.experiment.addLoop(trials_4nback); // add the loop to the experiment
    currentLoop = trials_4nback;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    trials_4nback.forEach(function() {
      snapshot = trials_4nback.getSnapshot();
    
      trials_4nbackLoopScheduler.add(importConditions(snapshot));
      trials_4nbackLoopScheduler.add(fixRoutineBegin(snapshot));
      trials_4nbackLoopScheduler.add(fixRoutineEachFrame());
      trials_4nbackLoopScheduler.add(fixRoutineEnd(snapshot));
      trials_4nbackLoopScheduler.add(trial_4nRoutineBegin(snapshot));
      trials_4nbackLoopScheduler.add(trial_4nRoutineEachFrame());
      trials_4nbackLoopScheduler.add(trial_4nRoutineEnd(snapshot));
      trials_4nbackLoopScheduler.add(trials_4nbackLoopEndIteration(trials_4nbackLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}

async function trials_4nbackLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials_4nback);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}

function trials_4nbackLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}

async function allrep_4nbackLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(allrep_4nback);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}

function allrep_4nbackLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}

function fixRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'fix' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    fixClock.reset(routineTimer.getTime());
    routineTimer.add(1.000000);
    fixMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('fix.started', globalClock.getTime());
    fixMaxDuration = null
    // keep track of which components have finished
    fixComponents = [];
    fixComponents.push(fix1);
    
    fixComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}

function fixRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'fix' ---
    // get current time
    t = fixClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *fix1* updates
    if (t >= 0.0 && fix1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      fix1.tStart = t;  // (not accounting for frame time here)
      fix1.frameNStart = frameN;  // exact frame index
      
      fix1.setAutoDraw(true);
    }
    
    
    // if fix1 is active this frame...
    if (fix1.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (fix1.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      fix1.tStop = t;  // not accounting for scr refresh
      fix1.frameNStop = frameN;  // exact frame index
      // update status
      fix1.status = PsychoJS.Status.FINISHED;
      fix1.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    fixComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}

function fixRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'fix' ---
    fixComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('fix.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (fixMaxDurationReached) {
        fixClock.add(fixMaxDuration);
    } else {
        fixClock.add(1.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}

function buffering_0_2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'buffering_0_2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    buffering_0_2Clock.reset(routineTimer.getTime());
    routineTimer.add(3.000000);
    buffering_0_2MaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from countreset_2
    Nloop = 0;
    
    psychoJS.experiment.addData('buffering_0_2.started', globalClock.getTime());
    buffering_0_2MaxDuration = null
    // keep track of which components have finished
    buffering_0_2Components = [];
    buffering_0_2Components.push(buffer02_txt);
    
    buffering_0_2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}

function buffering_0_2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'buffering_0_2' ---
    // get current time
    t = buffering_0_2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *buffer02_txt* updates
    if (t >= 0.0 && buffer02_txt.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      buffer02_txt.tStart = t;  // (not accounting for frame time here)
      buffer02_txt.frameNStart = frameN;  // exact frame index
      
      buffer02_txt.setAutoDraw(true);
    }
    
    
    // if buffer02_txt is active this frame...
    if (buffer02_txt.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 3.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (buffer02_txt.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      buffer02_txt.tStop = t;  // not accounting for scr refresh
      buffer02_txt.frameNStop = frameN;  // exact frame index
      // update status
      buffer02_txt.status = PsychoJS.Status.FINISHED;
      buffer02_txt.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    buffering_0_2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}

function buffering_0_2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'buffering_0_2' ---
    buffering_0_2Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('buffering_0_2.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (buffering_0_2MaxDurationReached) {
        buffering_0_2Clock.add(buffering_0_2MaxDuration);
    } else {
        buffering_0_2Clock.add(3.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}

function test_2nRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'test_2n' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    test_2nClock.reset(routineTimer.getTime());
    routineTimer.add(16.000000);
    test_2nMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from test_griddot2
    n_rows = 3;
    n_cols = 3;
    grid_size = 0.65;
    cell_size = (grid_size / n_rows);
    grid_lines = [];
    for (var i, _pj_c = 0, _pj_a = util.range((n_rows + 1)), _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
        i = _pj_a[_pj_c];
        y = (((- grid_size) / 2) + (i * cell_size));
        line = new visual.Rect(psychoJS.window, {"width": grid_size, "height": 0.01, "pos": [0, y], "fillColor": "white", "lineColor": "white"});
        grid_lines.push(line);
    }
    for (var j, _pj_c = 0, _pj_a = util.range((n_cols + 1)), _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
        j = _pj_a[_pj_c];
        x = (((- grid_size) / 2) + (j * cell_size));
        line = new visual.Rect(psychoJS.window, {"width": 0.01, "height": grid_size, "pos": [x, 0], "fillColor": "white", "lineColor": "white"});
        grid_lines.push(line);
    }
    dot = new visual.Circle(psychoJS.window, {"radius": 0.04, "fillColor": "red", "lineColor": "red"});
    step_duration = 2;
    step_index = 0;
    step_clock = new core.Clock();
    if ((Nloop === 2)) {
        currentLoop.finished = true;
    }
    Nloop = (Nloop + 1);
    
    test_griddot_resp2.keys = undefined;
    test_griddot_resp2.rt = undefined;
    _test_griddot_resp2_allKeys = [];
    psychoJS.experiment.addData('test_2n.started', globalClock.getTime());
    test_2nMaxDuration = null
    // keep track of which components have finished
    test_2nComponents = [];
    test_2nComponents.push(test_griddot_resp2);
    test_2nComponents.push(hint_no2);
    test_2nComponents.push(hint_quest2);
    test_2nComponents.push(hint_yes2);
    
    test_2nComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}

function test_2nRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'test_2n' ---
    // get current time
    t = test_2nClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from test_griddot2
    if ((step_index < sequence.length)) {
        [row_index, col_index] = sequence[step_index];
        dot.pos = [(((- grid_size) / 2) + ((col_index + 0.5) * cell_size)), (((- grid_size) / 2) + ((row_index + 0.5) * cell_size))];
        if ((step_index < 2)) {
            dot.fillColor = "orange";
            dot.lineColor = "orange";
        } else {
            dot.fillColor = "red";
            dot.lineColor = "red";
        }
        for (var line, _pj_c = 0, _pj_a = grid_lines, _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
            line = _pj_a[_pj_c];
            line.draw();
        }
        current_time = step_clock.getTime();
        if ((current_time < 1.8)) {
            dot.draw();
        }
        if ((current_time >= step_duration)) {
            step_clock.reset();
            step_index += 1;
        }
    } else {
        continueRoutine = false;
    }
    
    
    // *test_griddot_resp2* updates
    if (t >= 0.0 && test_griddot_resp2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      test_griddot_resp2.tStart = t;  // (not accounting for frame time here)
      test_griddot_resp2.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { test_griddot_resp2.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { test_griddot_resp2.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { test_griddot_resp2.clearEvents(); });
    }
    frameRemains = 0.0 + 16 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (test_griddot_resp2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      test_griddot_resp2.tStop = t;  // not accounting for scr refresh
      test_griddot_resp2.frameNStop = frameN;  // exact frame index
      // update status
      test_griddot_resp2.status = PsychoJS.Status.FINISHED;
      frameRemains = 0.0 + 16 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (test_griddot_resp2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        test_griddot_resp2.tStop = t;  // not accounting for scr refresh
        test_griddot_resp2.frameNStop = frameN;  // exact frame index
        // update status
        test_griddot_resp2.status = PsychoJS.Status.FINISHED;
        test_griddot_resp2.status = PsychoJS.Status.FINISHED;
          }
        
      }
      
      // if test_griddot_resp2 is active this frame...
      if (test_griddot_resp2.status === PsychoJS.Status.STARTED) {
        let theseKeys = test_griddot_resp2.getKeys({
          keyList: typeof ['left','right'] === 'string' ? [['left','right']] : ['left','right'], 
          waitRelease: false
        });
        _test_griddot_resp2_allKeys = _test_griddot_resp2_allKeys.concat(theseKeys);
        if (_test_griddot_resp2_allKeys.length > 0) {
          test_griddot_resp2.keys = _test_griddot_resp2_allKeys.map((key) => key.name);  // storing all keys
          test_griddot_resp2.rt = _test_griddot_resp2_allKeys.map((key) => key.rt);
          test_griddot_resp2.duration = _test_griddot_resp2_allKeys.map((key) => key.duration);
        }
      }
      
      
      // *hint_no2* updates
      if (t >= 4.0 && hint_no2.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        hint_no2.tStart = t;  // (not accounting for frame time here)
        hint_no2.frameNStart = frameN;  // exact frame index
        
        hint_no2.setAutoDraw(true);
      }
      
      
      // if hint_no2 is active this frame...
      if (hint_no2.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 4.0 + 12 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (hint_no2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        hint_no2.tStop = t;  // not accounting for scr refresh
        hint_no2.frameNStop = frameN;  // exact frame index
        // update status
        hint_no2.status = PsychoJS.Status.FINISHED;
        hint_no2.setAutoDraw(false);
      }
      
      
      // *hint_quest2* updates
      if (t >= 4.0 && hint_quest2.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        hint_quest2.tStart = t;  // (not accounting for frame time here)
        hint_quest2.frameNStart = frameN;  // exact frame index
        
        hint_quest2.setAutoDraw(true);
      }
      
      
      // if hint_quest2 is active this frame...
      if (hint_quest2.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 4.0 + 12 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (hint_quest2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        hint_quest2.tStop = t;  // not accounting for scr refresh
        hint_quest2.frameNStop = frameN;  // exact frame index
        // update status
        hint_quest2.status = PsychoJS.Status.FINISHED;
        hint_quest2.setAutoDraw(false);
      }
      
      
      // *hint_yes2* updates
      if (t >= 4.0 && hint_yes2.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        hint_yes2.tStart = t;  // (not accounting for frame time here)
        hint_yes2.frameNStart = frameN;  // exact frame index
        
        hint_yes2.setAutoDraw(true);
      }
      
      
      // if hint_yes2 is active this frame...
      if (hint_yes2.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 4.0 + 12 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (hint_yes2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        hint_yes2.tStop = t;  // not accounting for scr refresh
        hint_yes2.frameNStop = frameN;  // exact frame index
        // update status
        hint_yes2.status = PsychoJS.Status.FINISHED;
        hint_yes2.setAutoDraw(false);
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      test_2nComponents.forEach( function(thisComponent) {
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
        }
      });
      
      // refresh the screen if continuing
      if (continueRoutine && routineTimer.getTime() > 0) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  function test_2nRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'test_2n' ---
      test_2nComponents.forEach( function(thisComponent) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      });
      psychoJS.experiment.addData('test_2n.stopped', globalClock.getTime());
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(test_griddot_resp2.corr, level);
      }
      psychoJS.experiment.addData('test_griddot_resp2.keys', test_griddot_resp2.keys);
      if (typeof test_griddot_resp2.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('test_griddot_resp2.rt', test_griddot_resp2.rt);
          psychoJS.experiment.addData('test_griddot_resp2.duration', test_griddot_resp2.duration);
          }
      
      test_griddot_resp2.stop();
      if (routineForceEnded) {
          routineTimer.reset();} else if (test_2nMaxDurationReached) {
          test_2nClock.add(test_2nMaxDuration);
      } else {
          test_2nClock.add(16.000000);
      }
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  function buffering_2_3RoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'buffering_2_3' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      buffering_2_3Clock.reset(routineTimer.getTime());
      routineTimer.add(3.000000);
      buffering_2_3MaxDurationReached = false;
      // update component parameters for each repeat
      // Run 'Begin Routine' code from countreset_3
      Nloop = 0;
      
      psychoJS.experiment.addData('buffering_2_3.started', globalClock.getTime());
      buffering_2_3MaxDuration = null
      // keep track of which components have finished
      buffering_2_3Components = [];
      buffering_2_3Components.push(buffer23_txt);
      
      buffering_2_3Components.forEach( function(thisComponent) {
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
         });
      return Scheduler.Event.NEXT;
    }
  }
  
  function buffering_2_3RoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'buffering_2_3' ---
      // get current time
      t = buffering_2_3Clock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      
      // *buffer23_txt* updates
      if (t >= 0.0 && buffer23_txt.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        buffer23_txt.tStart = t;  // (not accounting for frame time here)
        buffer23_txt.frameNStart = frameN;  // exact frame index
        
        buffer23_txt.setAutoDraw(true);
      }
      
      
      // if buffer23_txt is active this frame...
      if (buffer23_txt.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 0.0 + 3.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (buffer23_txt.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        buffer23_txt.tStop = t;  // not accounting for scr refresh
        buffer23_txt.frameNStop = frameN;  // exact frame index
        // update status
        buffer23_txt.status = PsychoJS.Status.FINISHED;
        buffer23_txt.setAutoDraw(false);
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      buffering_2_3Components.forEach( function(thisComponent) {
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
        }
      });
      
      // refresh the screen if continuing
      if (continueRoutine && routineTimer.getTime() > 0) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  function buffering_2_3RoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'buffering_2_3' ---
      buffering_2_3Components.forEach( function(thisComponent) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      });
      psychoJS.experiment.addData('buffering_2_3.stopped', globalClock.getTime());
      if (routineForceEnded) {
          routineTimer.reset();} else if (buffering_2_3MaxDurationReached) {
          buffering_2_3Clock.add(buffering_2_3MaxDuration);
      } else {
          buffering_2_3Clock.add(3.000000);
      }
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  function test_3nRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'test_3n' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      test_3nClock.reset(routineTimer.getTime());
      routineTimer.add(18.000000);
      test_3nMaxDurationReached = false;
      // update component parameters for each repeat
      // Run 'Begin Routine' code from test_griddot3
      n_rows = 3;
      n_cols = 3;
      grid_size = 0.65;
      cell_size = (grid_size / n_rows);
      grid_lines = [];
      for (var i, _pj_c = 0, _pj_a = util.range((n_rows + 1)), _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
          i = _pj_a[_pj_c];
          y = (((- grid_size) / 2) + (i * cell_size));
          line = new visual.Rect(psychoJS.window, {"width": grid_size, "height": 0.01, "pos": [0, y], "fillColor": "white", "lineColor": "white"});
          grid_lines.push(line);
      }
      for (var j, _pj_c = 0, _pj_a = util.range((n_cols + 1)), _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
          j = _pj_a[_pj_c];
          x = (((- grid_size) / 2) + (j * cell_size));
          line = new visual.Rect(psychoJS.window, {"width": 0.01, "height": grid_size, "pos": [x, 0], "fillColor": "white", "lineColor": "white"});
          grid_lines.push(line);
      }
      dot = new visual.Circle(psychoJS.window, {"radius": 0.04, "fillColor": "red", "lineColor": "red"});
      step_duration = 2;
      step_index = 0;
      step_clock = new core.Clock();
      if ((Nloop === 2)) {
          currentLoop.finished = true;
      }
      Nloop = (Nloop + 1);
      
      test_griddot_resp3.keys = undefined;
      test_griddot_resp3.rt = undefined;
      _test_griddot_resp3_allKeys = [];
      psychoJS.experiment.addData('test_3n.started', globalClock.getTime());
      test_3nMaxDuration = null
      // keep track of which components have finished
      test_3nComponents = [];
      test_3nComponents.push(test_griddot_resp3);
      test_3nComponents.push(hint_no3);
      test_3nComponents.push(hint_quest3);
      test_3nComponents.push(hint_yes3);
      
      test_3nComponents.forEach( function(thisComponent) {
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
         });
      return Scheduler.Event.NEXT;
    }
  }
  
  function test_3nRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'test_3n' ---
      // get current time
      t = test_3nClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      // Run 'Each Frame' code from test_griddot3
      if ((step_index < sequence.length)) {
          [row_index, col_index] = sequence[step_index];
          dot.pos = [(((- grid_size) / 2) + ((col_index + 0.5) * cell_size)), (((- grid_size) / 2) + ((row_index + 0.5) * cell_size))];
          if ((step_index < 3)) {
              dot.fillColor = "purple";
              dot.lineColor = "purple";
          } else {
              dot.fillColor = "red";
              dot.lineColor = "red";
          }
          for (var line, _pj_c = 0, _pj_a = grid_lines, _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
              line = _pj_a[_pj_c];
              line.draw();
          }
          current_time = step_clock.getTime();
          if ((current_time < 1.8)) {
              dot.draw();
          }
          if ((current_time >= step_duration)) {
              step_clock.reset();
              step_index += 1;
          }
      } else {
          continueRoutine = false;
      }
      
      
      // *test_griddot_resp3* updates
      if (t >= 0.0 && test_griddot_resp3.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        test_griddot_resp3.tStart = t;  // (not accounting for frame time here)
        test_griddot_resp3.frameNStart = frameN;  // exact frame index
        
        // keyboard checking is just starting
        psychoJS.window.callOnFlip(function() { test_griddot_resp3.clock.reset(); });  // t=0 on next screen flip
        psychoJS.window.callOnFlip(function() { test_griddot_resp3.start(); }); // start on screen flip
        psychoJS.window.callOnFlip(function() { test_griddot_resp3.clearEvents(); });
      }
      frameRemains = 0.0 + 18 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (test_griddot_resp3.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        test_griddot_resp3.tStop = t;  // not accounting for scr refresh
        test_griddot_resp3.frameNStop = frameN;  // exact frame index
        // update status
        test_griddot_resp3.status = PsychoJS.Status.FINISHED;
        frameRemains = 0.0 + 18 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
        if (test_griddot_resp3.status === PsychoJS.Status.STARTED && t >= frameRemains) {
          // keep track of stop time/frame for later
          test_griddot_resp3.tStop = t;  // not accounting for scr refresh
          test_griddot_resp3.frameNStop = frameN;  // exact frame index
          // update status
          test_griddot_resp3.status = PsychoJS.Status.FINISHED;
          test_griddot_resp3.status = PsychoJS.Status.FINISHED;
            }
          
        }
        
        // if test_griddot_resp3 is active this frame...
        if (test_griddot_resp3.status === PsychoJS.Status.STARTED) {
          let theseKeys = test_griddot_resp3.getKeys({
            keyList: typeof ['left','right'] === 'string' ? [['left','right']] : ['left','right'], 
            waitRelease: false
          });
          _test_griddot_resp3_allKeys = _test_griddot_resp3_allKeys.concat(theseKeys);
          if (_test_griddot_resp3_allKeys.length > 0) {
            test_griddot_resp3.keys = _test_griddot_resp3_allKeys.map((key) => key.name);  // storing all keys
            test_griddot_resp3.rt = _test_griddot_resp3_allKeys.map((key) => key.rt);
            test_griddot_resp3.duration = _test_griddot_resp3_allKeys.map((key) => key.duration);
          }
        }
        
        
        // *hint_no3* updates
        if (t >= 6.0 && hint_no3.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          hint_no3.tStart = t;  // (not accounting for frame time here)
          hint_no3.frameNStart = frameN;  // exact frame index
          
          hint_no3.setAutoDraw(true);
        }
        
        
        // if hint_no3 is active this frame...
        if (hint_no3.status === PsychoJS.Status.STARTED) {
        }
        
        frameRemains = 6.0 + 12 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
        if (hint_no3.status === PsychoJS.Status.STARTED && t >= frameRemains) {
          // keep track of stop time/frame for later
          hint_no3.tStop = t;  // not accounting for scr refresh
          hint_no3.frameNStop = frameN;  // exact frame index
          // update status
          hint_no3.status = PsychoJS.Status.FINISHED;
          hint_no3.setAutoDraw(false);
        }
        
        
        // *hint_quest3* updates
        if (t >= 6.0 && hint_quest3.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          hint_quest3.tStart = t;  // (not accounting for frame time here)
          hint_quest3.frameNStart = frameN;  // exact frame index
          
          hint_quest3.setAutoDraw(true);
        }
        
        
        // if hint_quest3 is active this frame...
        if (hint_quest3.status === PsychoJS.Status.STARTED) {
        }
        
        frameRemains = 6.0 + 12 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
        if (hint_quest3.status === PsychoJS.Status.STARTED && t >= frameRemains) {
          // keep track of stop time/frame for later
          hint_quest3.tStop = t;  // not accounting for scr refresh
          hint_quest3.frameNStop = frameN;  // exact frame index
          // update status
          hint_quest3.status = PsychoJS.Status.FINISHED;
          hint_quest3.setAutoDraw(false);
        }
        
        
        // *hint_yes3* updates
        if (t >= 6.0 && hint_yes3.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          hint_yes3.tStart = t;  // (not accounting for frame time here)
          hint_yes3.frameNStart = frameN;  // exact frame index
          
          hint_yes3.setAutoDraw(true);
        }
        
        
        // if hint_yes3 is active this frame...
        if (hint_yes3.status === PsychoJS.Status.STARTED) {
        }
        
        frameRemains = 6.0 + 12 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
        if (hint_yes3.status === PsychoJS.Status.STARTED && t >= frameRemains) {
          // keep track of stop time/frame for later
          hint_yes3.tStop = t;  // not accounting for scr refresh
          hint_yes3.frameNStop = frameN;  // exact frame index
          // update status
          hint_yes3.status = PsychoJS.Status.FINISHED;
          hint_yes3.setAutoDraw(false);
        }
        
        // check for quit (typically the Esc key)
        if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
          return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
        }
        
        // check if the Routine should terminate
        if (!continueRoutine) {  // a component has requested a forced-end of Routine
          routineForceEnded = true;
          return Scheduler.Event.NEXT;
        }
        
        continueRoutine = false;  // reverts to True if at least one component still running
        test_3nComponents.forEach( function(thisComponent) {
          if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
            continueRoutine = true;
          }
        });
        
        // refresh the screen if continuing
        if (continueRoutine && routineTimer.getTime() > 0) {
          return Scheduler.Event.FLIP_REPEAT;
        } else {
          return Scheduler.Event.NEXT;
        }
      };
    }
    
    function test_3nRoutineEnd(snapshot) {
      return async function () {
        //--- Ending Routine 'test_3n' ---
        test_3nComponents.forEach( function(thisComponent) {
          if (typeof thisComponent.setAutoDraw === 'function') {
            thisComponent.setAutoDraw(false);
          }
        });
        psychoJS.experiment.addData('test_3n.stopped', globalClock.getTime());
        // update the trial handler
        if (currentLoop instanceof MultiStairHandler) {
          currentLoop.addResponse(test_griddot_resp3.corr, level);
        }
        psychoJS.experiment.addData('test_griddot_resp3.keys', test_griddot_resp3.keys);
        if (typeof test_griddot_resp3.keys !== 'undefined') {  // we had a response
            psychoJS.experiment.addData('test_griddot_resp3.rt', test_griddot_resp3.rt);
            psychoJS.experiment.addData('test_griddot_resp3.duration', test_griddot_resp3.duration);
            }
        
        test_griddot_resp3.stop();
        if (routineForceEnded) {
            routineTimer.reset();} else if (test_3nMaxDurationReached) {
            test_3nClock.add(test_3nMaxDuration);
        } else {
            test_3nClock.add(18.000000);
        }
        // Routines running outside a loop should always advance the datafile row
        if (currentLoop === psychoJS.experiment) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        return Scheduler.Event.NEXT;
      }
    }
    
    function buffering_3_4RoutineBegin(snapshot) {
      return async function () {
        TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
        
        //--- Prepare to start Routine 'buffering_3_4' ---
        t = 0;
        frameN = -1;
        continueRoutine = true; // until we're told otherwise
        // keep track of whether this Routine was forcibly ended
        routineForceEnded = false;
        buffering_3_4Clock.reset(routineTimer.getTime());
        routineTimer.add(3.000000);
        buffering_3_4MaxDurationReached = false;
        // update component parameters for each repeat
        // Run 'Begin Routine' code from countreset_4
        Nloop = 0;
        
        psychoJS.experiment.addData('buffering_3_4.started', globalClock.getTime());
        buffering_3_4MaxDuration = null
        // keep track of which components have finished
        buffering_3_4Components = [];
        buffering_3_4Components.push(buffer34_txt);
        
        buffering_3_4Components.forEach( function(thisComponent) {
          if ('status' in thisComponent)
            thisComponent.status = PsychoJS.Status.NOT_STARTED;
           });
        return Scheduler.Event.NEXT;
      }
    }
    
    function buffering_3_4RoutineEachFrame() {
      return async function () {
        //--- Loop for each frame of Routine 'buffering_3_4' ---
        // get current time
        t = buffering_3_4Clock.getTime();
        frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
        // update/draw components on each frame
        
        // *buffer34_txt* updates
        if (t >= 0.0 && buffer34_txt.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          buffer34_txt.tStart = t;  // (not accounting for frame time here)
          buffer34_txt.frameNStart = frameN;  // exact frame index
          
          buffer34_txt.setAutoDraw(true);
        }
        
        
        // if buffer34_txt is active this frame...
        if (buffer34_txt.status === PsychoJS.Status.STARTED) {
        }
        
        frameRemains = 0.0 + 3.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
        if (buffer34_txt.status === PsychoJS.Status.STARTED && t >= frameRemains) {
          // keep track of stop time/frame for later
          buffer34_txt.tStop = t;  // not accounting for scr refresh
          buffer34_txt.frameNStop = frameN;  // exact frame index
          // update status
          buffer34_txt.status = PsychoJS.Status.FINISHED;
          buffer34_txt.setAutoDraw(false);
        }
        
        // check for quit (typically the Esc key)
        if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
          return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
        }
        
        // check if the Routine should terminate
        if (!continueRoutine) {  // a component has requested a forced-end of Routine
          routineForceEnded = true;
          return Scheduler.Event.NEXT;
        }
        
        continueRoutine = false;  // reverts to True if at least one component still running
        buffering_3_4Components.forEach( function(thisComponent) {
          if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
            continueRoutine = true;
          }
        });
        
        // refresh the screen if continuing
        if (continueRoutine && routineTimer.getTime() > 0) {
          return Scheduler.Event.FLIP_REPEAT;
        } else {
          return Scheduler.Event.NEXT;
        }
      };
    }
    
    function buffering_3_4RoutineEnd(snapshot) {
      return async function () {
        //--- Ending Routine 'buffering_3_4' ---
        buffering_3_4Components.forEach( function(thisComponent) {
          if (typeof thisComponent.setAutoDraw === 'function') {
            thisComponent.setAutoDraw(false);
          }
        });
        psychoJS.experiment.addData('buffering_3_4.stopped', globalClock.getTime());
        if (routineForceEnded) {
            routineTimer.reset();} else if (buffering_3_4MaxDurationReached) {
            buffering_3_4Clock.add(buffering_3_4MaxDuration);
        } else {
            buffering_3_4Clock.add(3.000000);
        }
        // Routines running outside a loop should always advance the datafile row
        if (currentLoop === psychoJS.experiment) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        return Scheduler.Event.NEXT;
      }
    }
    
    function test_4nRoutineBegin(snapshot) {
      return async function () {
        TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
        
        //--- Prepare to start Routine 'test_4n' ---
        t = 0;
        frameN = -1;
        continueRoutine = true; // until we're told otherwise
        // keep track of whether this Routine was forcibly ended
        routineForceEnded = false;
        test_4nClock.reset(routineTimer.getTime());
        routineTimer.add(20.000000);
        test_4nMaxDurationReached = false;
        // update component parameters for each repeat
        // Run 'Begin Routine' code from test_griddot4
        n_rows = 3;
        n_cols = 3;
        grid_size = 0.65;
        cell_size = (grid_size / n_rows);
        grid_lines = [];
        for (var i, _pj_c = 0, _pj_a = util.range((n_rows + 1)), _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
            i = _pj_a[_pj_c];
            y = (((- grid_size) / 2) + (i * cell_size));
            line = new visual.Rect(psychoJS.window, {"width": grid_size, "height": 0.01, "pos": [0, y], "fillColor": "white", "lineColor": "white"});
            grid_lines.push(line);
        }
        for (var j, _pj_c = 0, _pj_a = util.range((n_cols + 1)), _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
            j = _pj_a[_pj_c];
            x = (((- grid_size) / 2) + (j * cell_size));
            line = new visual.Rect(psychoJS.window, {"width": 0.01, "height": grid_size, "pos": [x, 0], "fillColor": "white", "lineColor": "white"});
            grid_lines.push(line);
        }
        dot = new visual.Circle(psychoJS.window, {"radius": 0.04, "fillColor": "red", "lineColor": "red"});
        step_duration = 2;
        step_index = 0;
        step_clock = new core.Clock();
        if ((Nloop === 2)) {
            currentLoop.finished = true;
        }
        Nloop = (Nloop + 1);
        
        test_griddot_resp4.keys = undefined;
        test_griddot_resp4.rt = undefined;
        _test_griddot_resp4_allKeys = [];
        psychoJS.experiment.addData('test_4n.started', globalClock.getTime());
        test_4nMaxDuration = null
        // keep track of which components have finished
        test_4nComponents = [];
        test_4nComponents.push(test_griddot_resp4);
        test_4nComponents.push(hint_no4);
        test_4nComponents.push(hint_yes4);
        test_4nComponents.push(hint_quest4);
        
        test_4nComponents.forEach( function(thisComponent) {
          if ('status' in thisComponent)
            thisComponent.status = PsychoJS.Status.NOT_STARTED;
           });
        return Scheduler.Event.NEXT;
      }
    }
    
    function test_4nRoutineEachFrame() {
      return async function () {
        //--- Loop for each frame of Routine 'test_4n' ---
        // get current time
        t = test_4nClock.getTime();
        frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
        // update/draw components on each frame
        // Run 'Each Frame' code from test_griddot4
        if ((step_index < sequence.length)) {
            [row_index, col_index] = sequence[step_index];
            dot.pos = [(((- grid_size) / 2) + ((col_index + 0.5) * cell_size)), (((- grid_size) / 2) + ((row_index + 0.5) * cell_size))];
            if ((step_index < 4)) {
                dot.fillColor = "yellow";
                dot.lineColor = "yellow";
            } else {
                dot.fillColor = "red";
                dot.lineColor = "red";
            }
            for (var line, _pj_c = 0, _pj_a = grid_lines, _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
                line = _pj_a[_pj_c];
                line.draw();
            }
            current_time = step_clock.getTime();
            if ((current_time < 1.8)) {
                dot.draw();
            }
            if ((current_time >= step_duration)) {
                step_clock.reset();
                step_index += 1;
            }
        } else {
            continueRoutine = false;
        }
        
        
        // *test_griddot_resp4* updates
        if (t >= 0.0 && test_griddot_resp4.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          test_griddot_resp4.tStart = t;  // (not accounting for frame time here)
          test_griddot_resp4.frameNStart = frameN;  // exact frame index
          
          // keyboard checking is just starting
          psychoJS.window.callOnFlip(function() { test_griddot_resp4.clock.reset(); });  // t=0 on next screen flip
          psychoJS.window.callOnFlip(function() { test_griddot_resp4.start(); }); // start on screen flip
          psychoJS.window.callOnFlip(function() { test_griddot_resp4.clearEvents(); });
        }
        frameRemains = 0.0 + 20 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
        if (test_griddot_resp4.status === PsychoJS.Status.STARTED && t >= frameRemains) {
          // keep track of stop time/frame for later
          test_griddot_resp4.tStop = t;  // not accounting for scr refresh
          test_griddot_resp4.frameNStop = frameN;  // exact frame index
          // update status
          test_griddot_resp4.status = PsychoJS.Status.FINISHED;
          frameRemains = 0.0 + 20 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
          if (test_griddot_resp4.status === PsychoJS.Status.STARTED && t >= frameRemains) {
            // keep track of stop time/frame for later
            test_griddot_resp4.tStop = t;  // not accounting for scr refresh
            test_griddot_resp4.frameNStop = frameN;  // exact frame index
            // update status
            test_griddot_resp4.status = PsychoJS.Status.FINISHED;
            test_griddot_resp4.status = PsychoJS.Status.FINISHED;
              }
            
          }
          
          // if test_griddot_resp4 is active this frame...
          if (test_griddot_resp4.status === PsychoJS.Status.STARTED) {
            let theseKeys = test_griddot_resp4.getKeys({
              keyList: typeof ['left','right'] === 'string' ? [['left','right']] : ['left','right'], 
              waitRelease: false
            });
            _test_griddot_resp4_allKeys = _test_griddot_resp4_allKeys.concat(theseKeys);
            if (_test_griddot_resp4_allKeys.length > 0) {
              test_griddot_resp4.keys = _test_griddot_resp4_allKeys.map((key) => key.name);  // storing all keys
              test_griddot_resp4.rt = _test_griddot_resp4_allKeys.map((key) => key.rt);
              test_griddot_resp4.duration = _test_griddot_resp4_allKeys.map((key) => key.duration);
            }
          }
          
          
          // *hint_no4* updates
          if (t >= 8.0 && hint_no4.status === PsychoJS.Status.NOT_STARTED) {
            // keep track of start time/frame for later
            hint_no4.tStart = t;  // (not accounting for frame time here)
            hint_no4.frameNStart = frameN;  // exact frame index
            
            hint_no4.setAutoDraw(true);
          }
          
          
          // if hint_no4 is active this frame...
          if (hint_no4.status === PsychoJS.Status.STARTED) {
          }
          
          frameRemains = 8.0 + 12 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
          if (hint_no4.status === PsychoJS.Status.STARTED && t >= frameRemains) {
            // keep track of stop time/frame for later
            hint_no4.tStop = t;  // not accounting for scr refresh
            hint_no4.frameNStop = frameN;  // exact frame index
            // update status
            hint_no4.status = PsychoJS.Status.FINISHED;
            hint_no4.setAutoDraw(false);
          }
          
          
          // *hint_yes4* updates
          if (t >= 8.0 && hint_yes4.status === PsychoJS.Status.NOT_STARTED) {
            // keep track of start time/frame for later
            hint_yes4.tStart = t;  // (not accounting for frame time here)
            hint_yes4.frameNStart = frameN;  // exact frame index
            
            hint_yes4.setAutoDraw(true);
          }
          
          
          // if hint_yes4 is active this frame...
          if (hint_yes4.status === PsychoJS.Status.STARTED) {
          }
          
          frameRemains = 8.0 + 12 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
          if (hint_yes4.status === PsychoJS.Status.STARTED && t >= frameRemains) {
            // keep track of stop time/frame for later
            hint_yes4.tStop = t;  // not accounting for scr refresh
            hint_yes4.frameNStop = frameN;  // exact frame index
            // update status
            hint_yes4.status = PsychoJS.Status.FINISHED;
            hint_yes4.setAutoDraw(false);
          }
          
          
          // *hint_quest4* updates
          if (t >= 8.0 && hint_quest4.status === PsychoJS.Status.NOT_STARTED) {
            // keep track of start time/frame for later
            hint_quest4.tStart = t;  // (not accounting for frame time here)
            hint_quest4.frameNStart = frameN;  // exact frame index
            
            hint_quest4.setAutoDraw(true);
          }
          
          
          // if hint_quest4 is active this frame...
          if (hint_quest4.status === PsychoJS.Status.STARTED) {
          }
          
          frameRemains = 8.0 + 12 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
          if (hint_quest4.status === PsychoJS.Status.STARTED && t >= frameRemains) {
            // keep track of stop time/frame for later
            hint_quest4.tStop = t;  // not accounting for scr refresh
            hint_quest4.frameNStop = frameN;  // exact frame index
            // update status
            hint_quest4.status = PsychoJS.Status.FINISHED;
            hint_quest4.setAutoDraw(false);
          }
          
          // check for quit (typically the Esc key)
          if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
            return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
          }
          
          // check if the Routine should terminate
          if (!continueRoutine) {  // a component has requested a forced-end of Routine
            routineForceEnded = true;
            return Scheduler.Event.NEXT;
          }
          
          continueRoutine = false;  // reverts to True if at least one component still running
          test_4nComponents.forEach( function(thisComponent) {
            if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
              continueRoutine = true;
            }
          });
          
          // refresh the screen if continuing
          if (continueRoutine && routineTimer.getTime() > 0) {
            return Scheduler.Event.FLIP_REPEAT;
          } else {
            return Scheduler.Event.NEXT;
          }
        };
      }
      
      function test_4nRoutineEnd(snapshot) {
        return async function () {
          //--- Ending Routine 'test_4n' ---
          test_4nComponents.forEach( function(thisComponent) {
            if (typeof thisComponent.setAutoDraw === 'function') {
              thisComponent.setAutoDraw(false);
            }
          });
          psychoJS.experiment.addData('test_4n.stopped', globalClock.getTime());
          // update the trial handler
          if (currentLoop instanceof MultiStairHandler) {
            currentLoop.addResponse(test_griddot_resp4.corr, level);
          }
          psychoJS.experiment.addData('test_griddot_resp4.keys', test_griddot_resp4.keys);
          if (typeof test_griddot_resp4.keys !== 'undefined') {  // we had a response
              psychoJS.experiment.addData('test_griddot_resp4.rt', test_griddot_resp4.rt);
              psychoJS.experiment.addData('test_griddot_resp4.duration', test_griddot_resp4.duration);
              }
          
          test_griddot_resp4.stop();
          if (routineForceEnded) {
              routineTimer.reset();} else if (test_4nMaxDurationReached) {
              test_4nClock.add(test_4nMaxDuration);
          } else {
              test_4nClock.add(20.000000);
          }
          // Routines running outside a loop should always advance the datafile row
          if (currentLoop === psychoJS.experiment) {
            psychoJS.experiment.nextEntry(snapshot);
          }
          return Scheduler.Event.NEXT;
        }
      }
      
      function test_confirmRoutineBegin(snapshot) {
        return async function () {
          TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
          
          //--- Prepare to start Routine 'test_confirm' ---
          t = 0;
          frameN = -1;
          continueRoutine = true; // until we're told otherwise
          // keep track of whether this Routine was forcibly ended
          routineForceEnded = false;
          test_confirmClock.reset();
          routineTimer.reset();
          test_confirmMaxDurationReached = false;
          // update component parameters for each repeat
          confirm_resp.keys = undefined;
          confirm_resp.rt = undefined;
          _confirm_resp_allKeys = [];
          psychoJS.experiment.addData('test_confirm.started', globalClock.getTime());
          test_confirmMaxDuration = null
          // keep track of which components have finished
          test_confirmComponents = [];
          test_confirmComponents.push(confirm_txt);
          test_confirmComponents.push(confirm_resp);
          
          test_confirmComponents.forEach( function(thisComponent) {
            if ('status' in thisComponent)
              thisComponent.status = PsychoJS.Status.NOT_STARTED;
             });
          return Scheduler.Event.NEXT;
        }
      }
      
      function test_confirmRoutineEachFrame() {
        return async function () {
          //--- Loop for each frame of Routine 'test_confirm' ---
          // get current time
          t = test_confirmClock.getTime();
          frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
          // update/draw components on each frame
          
          // *confirm_txt* updates
          if (t >= 0.0 && confirm_txt.status === PsychoJS.Status.NOT_STARTED) {
            // keep track of start time/frame for later
            confirm_txt.tStart = t;  // (not accounting for frame time here)
            confirm_txt.frameNStart = frameN;  // exact frame index
            
            confirm_txt.setAutoDraw(true);
          }
          
          
          // if confirm_txt is active this frame...
          if (confirm_txt.status === PsychoJS.Status.STARTED) {
          }
          
          
          // *confirm_resp* updates
          if (t >= 0.0 && confirm_resp.status === PsychoJS.Status.NOT_STARTED) {
            // keep track of start time/frame for later
            confirm_resp.tStart = t;  // (not accounting for frame time here)
            confirm_resp.frameNStart = frameN;  // exact frame index
            
            // keyboard checking is just starting
            psychoJS.window.callOnFlip(function() { confirm_resp.clock.reset(); });  // t=0 on next screen flip
            psychoJS.window.callOnFlip(function() { confirm_resp.start(); }); // start on screen flip
            psychoJS.window.callOnFlip(function() { confirm_resp.clearEvents(); });
          }
          
          // if confirm_resp is active this frame...
          if (confirm_resp.status === PsychoJS.Status.STARTED) {
            let theseKeys = confirm_resp.getKeys({
              keyList: typeof ['y','n'] === 'string' ? [['y','n']] : ['y','n'], 
              waitRelease: false
            });
            _confirm_resp_allKeys = _confirm_resp_allKeys.concat(theseKeys);
            if (_confirm_resp_allKeys.length > 0) {
              confirm_resp.keys = _confirm_resp_allKeys[_confirm_resp_allKeys.length - 1].name;  // just the last key pressed
              confirm_resp.rt = _confirm_resp_allKeys[_confirm_resp_allKeys.length - 1].rt;
              confirm_resp.duration = _confirm_resp_allKeys[_confirm_resp_allKeys.length - 1].duration;
              // a response ends the routine
              continueRoutine = false;
            }
          }
          
          // check for quit (typically the Esc key)
          if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
            return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
          }
          
          // check if the Routine should terminate
          if (!continueRoutine) {  // a component has requested a forced-end of Routine
            routineForceEnded = true;
            return Scheduler.Event.NEXT;
          }
          
          continueRoutine = false;  // reverts to True if at least one component still running
          test_confirmComponents.forEach( function(thisComponent) {
            if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
              continueRoutine = true;
            }
          });
          
          // refresh the screen if continuing
          if (continueRoutine) {
            return Scheduler.Event.FLIP_REPEAT;
          } else {
            return Scheduler.Event.NEXT;
          }
        };
      }
      
      function test_confirmRoutineEnd(snapshot) {
        return async function () {
          //--- Ending Routine 'test_confirm' ---
          test_confirmComponents.forEach( function(thisComponent) {
            if (typeof thisComponent.setAutoDraw === 'function') {
              thisComponent.setAutoDraw(false);
            }
          });
          psychoJS.experiment.addData('test_confirm.stopped', globalClock.getTime());
          // update the trial handler
          if (currentLoop instanceof MultiStairHandler) {
            currentLoop.addResponse(confirm_resp.corr, level);
          }
          psychoJS.experiment.addData('confirm_resp.keys', confirm_resp.keys);
          if (typeof confirm_resp.keys !== 'undefined') {  // we had a response
              psychoJS.experiment.addData('confirm_resp.rt', confirm_resp.rt);
              psychoJS.experiment.addData('confirm_resp.duration', confirm_resp.duration);
              routineTimer.reset();
              }
          
          confirm_resp.stop();
          // Run 'End Routine' code from confirm_cond
          var _pj;
          function _pj_snippets(container) {
              function in_es6(left, right) {
                  if (((right instanceof Array) || ((typeof right) === "string"))) {
                      return (right.indexOf(left) > (- 1));
                  } else {
                      if (((right instanceof Map) || (right instanceof Set) || (right instanceof WeakMap) || (right instanceof WeakSet))) {
                          return right.has(left);
                      } else {
                          return (left in right);
                      }
                  }
              }
              container["in_es6"] = in_es6;
              return container;
          }
          _pj = {};
          _pj_snippets(_pj);
          if (_pj.in_es6("y", confirm_resp.keys)) {
              training_session.finished = true;
          }
          
          // the Routine "test_confirm" was not non-slip safe, so reset the non-slip timer
          routineTimer.reset();
          
          // Routines running outside a loop should always advance the datafile row
          if (currentLoop === psychoJS.experiment) {
            psychoJS.experiment.nextEntry(snapshot);
          }
          return Scheduler.Event.NEXT;
        }
      }
      
      function instruction_2RoutineBegin(snapshot) {
        return async function () {
          TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
          
          //--- Prepare to start Routine 'instruction_2' ---
          t = 0;
          frameN = -1;
          continueRoutine = true; // until we're told otherwise
          // keep track of whether this Routine was forcibly ended
          routineForceEnded = false;
          instruction_2Clock.reset();
          routineTimer.reset();
          instruction_2MaxDurationReached = false;
          // update component parameters for each repeat
          instr_resp_2.keys = undefined;
          instr_resp_2.rt = undefined;
          _instr_resp_2_allKeys = [];
          // Run 'Begin Routine' code from begin_setup_2
          import * as core from 'psychopy/core';
          Nloop = 0;
          
          psychoJS.experiment.addData('instruction_2.started', globalClock.getTime());
          instruction_2MaxDuration = null
          // keep track of which components have finished
          instruction_2Components = [];
          instruction_2Components.push(instr_text_2);
          instruction_2Components.push(instr_resp_2);
          
          instruction_2Components.forEach( function(thisComponent) {
            if ('status' in thisComponent)
              thisComponent.status = PsychoJS.Status.NOT_STARTED;
             });
          return Scheduler.Event.NEXT;
        }
      }
      
      function instruction_2RoutineEachFrame() {
        return async function () {
          //--- Loop for each frame of Routine 'instruction_2' ---
          // get current time
          t = instruction_2Clock.getTime();
          frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
          // update/draw components on each frame
          
          // *instr_text_2* updates
          if (t >= 0.0 && instr_text_2.status === PsychoJS.Status.NOT_STARTED) {
            // keep track of start time/frame for later
            instr_text_2.tStart = t;  // (not accounting for frame time here)
            instr_text_2.frameNStart = frameN;  // exact frame index
            
            instr_text_2.setAutoDraw(true);
          }
          
          
          // if instr_text_2 is active this frame...
          if (instr_text_2.status === PsychoJS.Status.STARTED) {
          }
          
          
          // *instr_resp_2* updates
          if (t >= 0.0 && instr_resp_2.status === PsychoJS.Status.NOT_STARTED) {
            // keep track of start time/frame for later
            instr_resp_2.tStart = t;  // (not accounting for frame time here)
            instr_resp_2.frameNStart = frameN;  // exact frame index
            
            // keyboard checking is just starting
            psychoJS.window.callOnFlip(function() { instr_resp_2.clock.reset(); });  // t=0 on next screen flip
            psychoJS.window.callOnFlip(function() { instr_resp_2.start(); }); // start on screen flip
            psychoJS.window.callOnFlip(function() { instr_resp_2.clearEvents(); });
          }
          
          // if instr_resp_2 is active this frame...
          if (instr_resp_2.status === PsychoJS.Status.STARTED) {
            let theseKeys = instr_resp_2.getKeys({
              keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
              waitRelease: false
            });
            _instr_resp_2_allKeys = _instr_resp_2_allKeys.concat(theseKeys);
            if (_instr_resp_2_allKeys.length > 0) {
              instr_resp_2.keys = _instr_resp_2_allKeys[_instr_resp_2_allKeys.length - 1].name;  // just the last key pressed
              instr_resp_2.rt = _instr_resp_2_allKeys[_instr_resp_2_allKeys.length - 1].rt;
              instr_resp_2.duration = _instr_resp_2_allKeys[_instr_resp_2_allKeys.length - 1].duration;
              // a response ends the routine
              continueRoutine = false;
            }
          }
          
          // check for quit (typically the Esc key)
          if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
            return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
          }
          
          // check if the Routine should terminate
          if (!continueRoutine) {  // a component has requested a forced-end of Routine
            routineForceEnded = true;
            return Scheduler.Event.NEXT;
          }
          
          continueRoutine = false;  // reverts to True if at least one component still running
          instruction_2Components.forEach( function(thisComponent) {
            if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
              continueRoutine = true;
            }
          });
          
          // refresh the screen if continuing
          if (continueRoutine) {
            return Scheduler.Event.FLIP_REPEAT;
          } else {
            return Scheduler.Event.NEXT;
          }
        };
      }
      
      function instruction_2RoutineEnd(snapshot) {
        return async function () {
          //--- Ending Routine 'instruction_2' ---
          instruction_2Components.forEach( function(thisComponent) {
            if (typeof thisComponent.setAutoDraw === 'function') {
              thisComponent.setAutoDraw(false);
            }
          });
          psychoJS.experiment.addData('instruction_2.stopped', globalClock.getTime());
          instr_resp_2.stop();
          // the Routine "instruction_2" was not non-slip safe, so reset the non-slip timer
          routineTimer.reset();
          
          // Routines running outside a loop should always advance the datafile row
          if (currentLoop === psychoJS.experiment) {
            psychoJS.experiment.nextEntry(snapshot);
          }
          return Scheduler.Event.NEXT;
        }
      }
      
      function trial_2nRoutineBegin(snapshot) {
        return async function () {
          TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
          
          //--- Prepare to start Routine 'trial_2n' ---
          t = 0;
          frameN = -1;
          continueRoutine = true; // until we're told otherwise
          // keep track of whether this Routine was forcibly ended
          routineForceEnded = false;
          trial_2nClock.reset(routineTimer.getTime());
          routineTimer.add(16.000000);
          trial_2nMaxDurationReached = false;
          // update component parameters for each repeat
          // Run 'Begin Routine' code from griddot2
          n_rows = 3;
          n_cols = 3;
          grid_size = 0.65;
          cell_size = (grid_size / n_rows);
          grid_lines = [];
          for (var i, _pj_c = 0, _pj_a = util.range((n_rows + 1)), _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
              i = _pj_a[_pj_c];
              y = (((- grid_size) / 2) + (i * cell_size));
              line = new visual.Rect(psychoJS.window, {"width": grid_size, "height": 0.01, "pos": [0, y], "fillColor": "white", "lineColor": "white"});
              grid_lines.push(line);
          }
          for (var j, _pj_c = 0, _pj_a = util.range((n_cols + 1)), _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
              j = _pj_a[_pj_c];
              x = (((- grid_size) / 2) + (j * cell_size));
              line = new visual.Rect(psychoJS.window, {"width": 0.01, "height": grid_size, "pos": [x, 0], "fillColor": "white", "lineColor": "white"});
              grid_lines.push(line);
          }
          dot = new visual.Circle(psychoJS.window, {"radius": 0.04, "fillColor": "red", "lineColor": "red"});
          step_duration = 2;
          step_index = 0;
          step_clock = new core.Clock();
          if ((Nloop === 5)) {
              currentLoop.finished = true;
          }
          Nloop = (Nloop + 1);
          
          griddot_resp2.keys = undefined;
          griddot_resp2.rt = undefined;
          _griddot_resp2_allKeys = [];
          psychoJS.experiment.addData('trial_2n.started', globalClock.getTime());
          trial_2nMaxDuration = null
          // keep track of which components have finished
          trial_2nComponents = [];
          trial_2nComponents.push(griddot_resp2);
          
          trial_2nComponents.forEach( function(thisComponent) {
            if ('status' in thisComponent)
              thisComponent.status = PsychoJS.Status.NOT_STARTED;
             });
          return Scheduler.Event.NEXT;
        }
      }
      
      function trial_2nRoutineEachFrame() {
        return async function () {
          //--- Loop for each frame of Routine 'trial_2n' ---
          // get current time
          t = trial_2nClock.getTime();
          frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
          // update/draw components on each frame
          // Run 'Each Frame' code from griddot2
          if ((step_index < sequence.length)) {
              [row_index, col_index] = sequence[step_index];
              dot.pos = [(((- grid_size) / 2) + ((col_index + 0.5) * cell_size)), (((- grid_size) / 2) + ((row_index + 0.5) * cell_size))];
              if ((step_index < 2)) {
                  dot.fillColor = "orange";
                  dot.lineColor = "orange";
              } else {
                  dot.fillColor = "red";
                  dot.lineColor = "red";
              }
              for (var line, _pj_c = 0, _pj_a = grid_lines, _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
                  line = _pj_a[_pj_c];
                  line.draw();
              }
              current_time = step_clock.getTime();
              if ((current_time < 1.8)) {
                  dot.draw();
              }
              if ((current_time >= step_duration)) {
                  step_clock.reset();
                  step_index += 1;
              }
          } else {
              continueRoutine = false;
          }
          
          
          // *griddot_resp2* updates
          if (t >= 0.0 && griddot_resp2.status === PsychoJS.Status.NOT_STARTED) {
            // keep track of start time/frame for later
            griddot_resp2.tStart = t;  // (not accounting for frame time here)
            griddot_resp2.frameNStart = frameN;  // exact frame index
            
            // keyboard checking is just starting
            psychoJS.window.callOnFlip(function() { griddot_resp2.clock.reset(); });  // t=0 on next screen flip
            psychoJS.window.callOnFlip(function() { griddot_resp2.start(); }); // start on screen flip
            psychoJS.window.callOnFlip(function() { griddot_resp2.clearEvents(); });
          }
          frameRemains = 0.0 + 16 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
          if (griddot_resp2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
            // keep track of stop time/frame for later
            griddot_resp2.tStop = t;  // not accounting for scr refresh
            griddot_resp2.frameNStop = frameN;  // exact frame index
            // update status
            griddot_resp2.status = PsychoJS.Status.FINISHED;
            frameRemains = 0.0 + 16 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
            if (griddot_resp2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
              // keep track of stop time/frame for later
              griddot_resp2.tStop = t;  // not accounting for scr refresh
              griddot_resp2.frameNStop = frameN;  // exact frame index
              // update status
              griddot_resp2.status = PsychoJS.Status.FINISHED;
              griddot_resp2.status = PsychoJS.Status.FINISHED;
                }
              
            }
            
            // if griddot_resp2 is active this frame...
            if (griddot_resp2.status === PsychoJS.Status.STARTED) {
              let theseKeys = griddot_resp2.getKeys({
                keyList: typeof ['left','right'] === 'string' ? [['left','right']] : ['left','right'], 
                waitRelease: false
              });
              _griddot_resp2_allKeys = _griddot_resp2_allKeys.concat(theseKeys);
              if (_griddot_resp2_allKeys.length > 0) {
                griddot_resp2.keys = _griddot_resp2_allKeys.map((key) => key.name);  // storing all keys
                griddot_resp2.rt = _griddot_resp2_allKeys.map((key) => key.rt);
                griddot_resp2.duration = _griddot_resp2_allKeys.map((key) => key.duration);
              }
            }
            
            // check for quit (typically the Esc key)
            if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
              return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
            }
            
            // check if the Routine should terminate
            if (!continueRoutine) {  // a component has requested a forced-end of Routine
              routineForceEnded = true;
              return Scheduler.Event.NEXT;
            }
            
            continueRoutine = false;  // reverts to True if at least one component still running
            trial_2nComponents.forEach( function(thisComponent) {
              if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
                continueRoutine = true;
              }
            });
            
            // refresh the screen if continuing
            if (continueRoutine && routineTimer.getTime() > 0) {
              return Scheduler.Event.FLIP_REPEAT;
            } else {
              return Scheduler.Event.NEXT;
            }
          };
        }
        
        function trial_2nRoutineEnd(snapshot) {
          return async function () {
            //--- Ending Routine 'trial_2n' ---
            trial_2nComponents.forEach( function(thisComponent) {
              if (typeof thisComponent.setAutoDraw === 'function') {
                thisComponent.setAutoDraw(false);
              }
            });
            psychoJS.experiment.addData('trial_2n.stopped', globalClock.getTime());
            // update the trial handler
            if (currentLoop instanceof MultiStairHandler) {
              currentLoop.addResponse(griddot_resp2.corr, level);
            }
            psychoJS.experiment.addData('griddot_resp2.keys', griddot_resp2.keys);
            if (typeof griddot_resp2.keys !== 'undefined') {  // we had a response
                psychoJS.experiment.addData('griddot_resp2.rt', griddot_resp2.rt);
                psychoJS.experiment.addData('griddot_resp2.duration', griddot_resp2.duration);
                }
            
            griddot_resp2.stop();
            if (routineForceEnded) {
                routineTimer.reset();} else if (trial_2nMaxDurationReached) {
                trial_2nClock.add(trial_2nMaxDuration);
            } else {
                trial_2nClock.add(16.000000);
            }
            // Routines running outside a loop should always advance the datafile row
            if (currentLoop === psychoJS.experiment) {
              psychoJS.experiment.nextEntry(snapshot);
            }
            return Scheduler.Event.NEXT;
          }
        }
        
        function timebreakRoutineBegin(snapshot) {
          return async function () {
            TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
            
            //--- Prepare to start Routine 'timebreak' ---
            t = 0;
            frameN = -1;
            continueRoutine = true; // until we're told otherwise
            // keep track of whether this Routine was forcibly ended
            routineForceEnded = false;
            timebreakClock.reset();
            routineTimer.reset();
            timebreakMaxDurationReached = false;
            // update component parameters for each repeat
            timeout_resp.keys = undefined;
            timeout_resp.rt = undefined;
            _timeout_resp_allKeys = [];
            // Run 'Begin Routine' code from countreset
            Nloop = 0;
            
            psychoJS.experiment.addData('timebreak.started', globalClock.getTime());
            timebreakMaxDuration = null
            // keep track of which components have finished
            timebreakComponents = [];
            timebreakComponents.push(timeout_txt);
            timebreakComponents.push(timeout_resp);
            
            timebreakComponents.forEach( function(thisComponent) {
              if ('status' in thisComponent)
                thisComponent.status = PsychoJS.Status.NOT_STARTED;
               });
            return Scheduler.Event.NEXT;
          }
        }
        
        function timebreakRoutineEachFrame() {
          return async function () {
            //--- Loop for each frame of Routine 'timebreak' ---
            // get current time
            t = timebreakClock.getTime();
            frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
            // update/draw components on each frame
            
            // *timeout_txt* updates
            if (t >= 0.0 && timeout_txt.status === PsychoJS.Status.NOT_STARTED) {
              // keep track of start time/frame for later
              timeout_txt.tStart = t;  // (not accounting for frame time here)
              timeout_txt.frameNStart = frameN;  // exact frame index
              
              timeout_txt.setAutoDraw(true);
            }
            
            
            // if timeout_txt is active this frame...
            if (timeout_txt.status === PsychoJS.Status.STARTED) {
            }
            
            
            // *timeout_resp* updates
            if (t >= 0.0 && timeout_resp.status === PsychoJS.Status.NOT_STARTED) {
              // keep track of start time/frame for later
              timeout_resp.tStart = t;  // (not accounting for frame time here)
              timeout_resp.frameNStart = frameN;  // exact frame index
              
              // keyboard checking is just starting
              psychoJS.window.callOnFlip(function() { timeout_resp.clock.reset(); });  // t=0 on next screen flip
              psychoJS.window.callOnFlip(function() { timeout_resp.start(); }); // start on screen flip
              psychoJS.window.callOnFlip(function() { timeout_resp.clearEvents(); });
            }
            
            // if timeout_resp is active this frame...
            if (timeout_resp.status === PsychoJS.Status.STARTED) {
              let theseKeys = timeout_resp.getKeys({
                keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
                waitRelease: false
              });
              _timeout_resp_allKeys = _timeout_resp_allKeys.concat(theseKeys);
              if (_timeout_resp_allKeys.length > 0) {
                timeout_resp.keys = _timeout_resp_allKeys[_timeout_resp_allKeys.length - 1].name;  // just the last key pressed
                timeout_resp.rt = _timeout_resp_allKeys[_timeout_resp_allKeys.length - 1].rt;
                timeout_resp.duration = _timeout_resp_allKeys[_timeout_resp_allKeys.length - 1].duration;
                // a response ends the routine
                continueRoutine = false;
              }
            }
            
            // check for quit (typically the Esc key)
            if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
              return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
            }
            
            // check if the Routine should terminate
            if (!continueRoutine) {  // a component has requested a forced-end of Routine
              routineForceEnded = true;
              return Scheduler.Event.NEXT;
            }
            
            continueRoutine = false;  // reverts to True if at least one component still running
            timebreakComponents.forEach( function(thisComponent) {
              if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
                continueRoutine = true;
              }
            });
            
            // refresh the screen if continuing
            if (continueRoutine) {
              return Scheduler.Event.FLIP_REPEAT;
            } else {
              return Scheduler.Event.NEXT;
            }
          };
        }
        
        function timebreakRoutineEnd(snapshot) {
          return async function () {
            //--- Ending Routine 'timebreak' ---
            timebreakComponents.forEach( function(thisComponent) {
              if (typeof thisComponent.setAutoDraw === 'function') {
                thisComponent.setAutoDraw(false);
              }
            });
            psychoJS.experiment.addData('timebreak.stopped', globalClock.getTime());
            timeout_resp.stop();
            // the Routine "timebreak" was not non-slip safe, so reset the non-slip timer
            routineTimer.reset();
            
            // Routines running outside a loop should always advance the datafile row
            if (currentLoop === psychoJS.experiment) {
              psychoJS.experiment.nextEntry(snapshot);
            }
            return Scheduler.Event.NEXT;
          }
        }
        
        function trial_3nRoutineBegin(snapshot) {
          return async function () {
            TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
            
            //--- Prepare to start Routine 'trial_3n' ---
            t = 0;
            frameN = -1;
            continueRoutine = true; // until we're told otherwise
            // keep track of whether this Routine was forcibly ended
            routineForceEnded = false;
            trial_3nClock.reset(routineTimer.getTime());
            routineTimer.add(18.000000);
            trial_3nMaxDurationReached = false;
            // update component parameters for each repeat
            // Run 'Begin Routine' code from griddot3
            n_rows = 3;
            n_cols = 3;
            grid_size = 0.65;
            cell_size = (grid_size / n_rows);
            grid_lines = [];
            for (var i, _pj_c = 0, _pj_a = util.range((n_rows + 1)), _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
                i = _pj_a[_pj_c];
                y = (((- grid_size) / 2) + (i * cell_size));
                line = new visual.Rect(psychoJS.window, {"width": grid_size, "height": 0.01, "pos": [0, y], "fillColor": "white", "lineColor": "white"});
                grid_lines.push(line);
            }
            for (var j, _pj_c = 0, _pj_a = util.range((n_cols + 1)), _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
                j = _pj_a[_pj_c];
                x = (((- grid_size) / 2) + (j * cell_size));
                line = new visual.Rect(psychoJS.window, {"width": 0.01, "height": grid_size, "pos": [x, 0], "fillColor": "white", "lineColor": "white"});
                grid_lines.push(line);
            }
            dot = new visual.Circle(psychoJS.window, {"radius": 0.04, "fillColor": "red", "lineColor": "red"});
            step_duration = 2;
            step_index = 0;
            step_clock = new core.Clock();
            if ((Nloop === 5)) {
                currentLoop.finished = true;
            }
            Nloop = (Nloop + 1);
            
            griddot_resp3.keys = undefined;
            griddot_resp3.rt = undefined;
            _griddot_resp3_allKeys = [];
            psychoJS.experiment.addData('trial_3n.started', globalClock.getTime());
            trial_3nMaxDuration = null
            // keep track of which components have finished
            trial_3nComponents = [];
            trial_3nComponents.push(griddot_resp3);
            
            trial_3nComponents.forEach( function(thisComponent) {
              if ('status' in thisComponent)
                thisComponent.status = PsychoJS.Status.NOT_STARTED;
               });
            return Scheduler.Event.NEXT;
          }
        }
        
        function trial_3nRoutineEachFrame() {
          return async function () {
            //--- Loop for each frame of Routine 'trial_3n' ---
            // get current time
            t = trial_3nClock.getTime();
            frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
            // update/draw components on each frame
            // Run 'Each Frame' code from griddot3
            if ((step_index < sequence.length)) {
                [row_index, col_index] = sequence[step_index];
                dot.pos = [(((- grid_size) / 2) + ((col_index + 0.5) * cell_size)), (((- grid_size) / 2) + ((row_index + 0.5) * cell_size))];
                if ((step_index < 3)) {
                    dot.fillColor = "purple";
                    dot.lineColor = "purple";
                } else {
                    dot.fillColor = "red";
                    dot.lineColor = "red";
                }
                for (var line, _pj_c = 0, _pj_a = grid_lines, _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
                    line = _pj_a[_pj_c];
                    line.draw();
                }
                current_time = step_clock.getTime();
                if ((current_time < 1.8)) {
                    dot.draw();
                }
                if ((current_time >= step_duration)) {
                    step_clock.reset();
                    step_index += 1;
                }
            } else {
                continueRoutine = false;
            }
            
            
            // *griddot_resp3* updates
            if (t >= 0.0 && griddot_resp3.status === PsychoJS.Status.NOT_STARTED) {
              // keep track of start time/frame for later
              griddot_resp3.tStart = t;  // (not accounting for frame time here)
              griddot_resp3.frameNStart = frameN;  // exact frame index
              
              // keyboard checking is just starting
              psychoJS.window.callOnFlip(function() { griddot_resp3.clock.reset(); });  // t=0 on next screen flip
              psychoJS.window.callOnFlip(function() { griddot_resp3.start(); }); // start on screen flip
              psychoJS.window.callOnFlip(function() { griddot_resp3.clearEvents(); });
            }
            frameRemains = 0.0 + 18 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
            if (griddot_resp3.status === PsychoJS.Status.STARTED && t >= frameRemains) {
              // keep track of stop time/frame for later
              griddot_resp3.tStop = t;  // not accounting for scr refresh
              griddot_resp3.frameNStop = frameN;  // exact frame index
              // update status
              griddot_resp3.status = PsychoJS.Status.FINISHED;
              frameRemains = 0.0 + 18 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
              if (griddot_resp3.status === PsychoJS.Status.STARTED && t >= frameRemains) {
                // keep track of stop time/frame for later
                griddot_resp3.tStop = t;  // not accounting for scr refresh
                griddot_resp3.frameNStop = frameN;  // exact frame index
                // update status
                griddot_resp3.status = PsychoJS.Status.FINISHED;
                griddot_resp3.status = PsychoJS.Status.FINISHED;
                  }
                
              }
              
              // if griddot_resp3 is active this frame...
              if (griddot_resp3.status === PsychoJS.Status.STARTED) {
                let theseKeys = griddot_resp3.getKeys({
                  keyList: typeof ['left','right'] === 'string' ? [['left','right']] : ['left','right'], 
                  waitRelease: false
                });
                _griddot_resp3_allKeys = _griddot_resp3_allKeys.concat(theseKeys);
                if (_griddot_resp3_allKeys.length > 0) {
                  griddot_resp3.keys = _griddot_resp3_allKeys.map((key) => key.name);  // storing all keys
                  griddot_resp3.rt = _griddot_resp3_allKeys.map((key) => key.rt);
                  griddot_resp3.duration = _griddot_resp3_allKeys.map((key) => key.duration);
                }
              }
              
              // check for quit (typically the Esc key)
              if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
                return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
              }
              
              // check if the Routine should terminate
              if (!continueRoutine) {  // a component has requested a forced-end of Routine
                routineForceEnded = true;
                return Scheduler.Event.NEXT;
              }
              
              continueRoutine = false;  // reverts to True if at least one component still running
              trial_3nComponents.forEach( function(thisComponent) {
                if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
                  continueRoutine = true;
                }
              });
              
              // refresh the screen if continuing
              if (continueRoutine && routineTimer.getTime() > 0) {
                return Scheduler.Event.FLIP_REPEAT;
              } else {
                return Scheduler.Event.NEXT;
              }
            };
          }
          
          function trial_3nRoutineEnd(snapshot) {
            return async function () {
              //--- Ending Routine 'trial_3n' ---
              trial_3nComponents.forEach( function(thisComponent) {
                if (typeof thisComponent.setAutoDraw === 'function') {
                  thisComponent.setAutoDraw(false);
                }
              });
              psychoJS.experiment.addData('trial_3n.stopped', globalClock.getTime());
              // update the trial handler
              if (currentLoop instanceof MultiStairHandler) {
                currentLoop.addResponse(griddot_resp3.corr, level);
              }
              psychoJS.experiment.addData('griddot_resp3.keys', griddot_resp3.keys);
              if (typeof griddot_resp3.keys !== 'undefined') {  // we had a response
                  psychoJS.experiment.addData('griddot_resp3.rt', griddot_resp3.rt);
                  psychoJS.experiment.addData('griddot_resp3.duration', griddot_resp3.duration);
                  }
              
              griddot_resp3.stop();
              if (routineForceEnded) {
                  routineTimer.reset();} else if (trial_3nMaxDurationReached) {
                  trial_3nClock.add(trial_3nMaxDuration);
              } else {
                  trial_3nClock.add(18.000000);
              }
              // Routines running outside a loop should always advance the datafile row
              if (currentLoop === psychoJS.experiment) {
                psychoJS.experiment.nextEntry(snapshot);
              }
              return Scheduler.Event.NEXT;
            }
          }
          
          function trial_4nRoutineBegin(snapshot) {
            return async function () {
              TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
              
              //--- Prepare to start Routine 'trial_4n' ---
              t = 0;
              frameN = -1;
              continueRoutine = true; // until we're told otherwise
              // keep track of whether this Routine was forcibly ended
              routineForceEnded = false;
              trial_4nClock.reset(routineTimer.getTime());
              routineTimer.add(20.000000);
              trial_4nMaxDurationReached = false;
              // update component parameters for each repeat
              // Run 'Begin Routine' code from griddot4
              n_rows = 3;
              n_cols = 3;
              grid_size = 0.65;
              cell_size = (grid_size / n_rows);
              grid_lines = [];
              for (var i, _pj_c = 0, _pj_a = util.range((n_rows + 1)), _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
                  i = _pj_a[_pj_c];
                  y = (((- grid_size) / 2) + (i * cell_size));
                  line = new visual.Rect(psychoJS.window, {"width": grid_size, "height": 0.01, "pos": [0, y], "fillColor": "white", "lineColor": "white"});
                  grid_lines.push(line);
              }
              for (var j, _pj_c = 0, _pj_a = util.range((n_cols + 1)), _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
                  j = _pj_a[_pj_c];
                  x = (((- grid_size) / 2) + (j * cell_size));
                  line = new visual.Rect(psychoJS.window, {"width": 0.01, "height": grid_size, "pos": [x, 0], "fillColor": "white", "lineColor": "white"});
                  grid_lines.push(line);
              }
              dot = new visual.Circle(psychoJS.window, {"radius": 0.04, "fillColor": "red", "lineColor": "red"});
              step_duration = 2;
              step_index = 0;
              step_clock = new core.Clock();
              if ((Nloop === 5)) {
                  currentLoop.finished = true;
              }
              Nloop = (Nloop + 1);
              
              griddot_resp4.keys = undefined;
              griddot_resp4.rt = undefined;
              _griddot_resp4_allKeys = [];
              psychoJS.experiment.addData('trial_4n.started', globalClock.getTime());
              trial_4nMaxDuration = null
              // keep track of which components have finished
              trial_4nComponents = [];
              trial_4nComponents.push(griddot_resp4);
              
              trial_4nComponents.forEach( function(thisComponent) {
                if ('status' in thisComponent)
                  thisComponent.status = PsychoJS.Status.NOT_STARTED;
                 });
              return Scheduler.Event.NEXT;
            }
          }
          
          function trial_4nRoutineEachFrame() {
            return async function () {
              //--- Loop for each frame of Routine 'trial_4n' ---
              // get current time
              t = trial_4nClock.getTime();
              frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
              // update/draw components on each frame
              // Run 'Each Frame' code from griddot4
              if ((step_index < sequence.length)) {
                  [row_index, col_index] = sequence[step_index];
                  dot.pos = [(((- grid_size) / 2) + ((col_index + 0.5) * cell_size)), (((- grid_size) / 2) + ((row_index + 0.5) * cell_size))];
                  if ((step_index < 4)) {
                      dot.fillColor = "yellow";
                      dot.lineColor = "yellow";
                  } else {
                      dot.fillColor = "red";
                      dot.lineColor = "red";
                  }
                  for (var line, _pj_c = 0, _pj_a = grid_lines, _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
                      line = _pj_a[_pj_c];
                      line.draw();
                  }
                  current_time = step_clock.getTime();
                  if ((current_time < 1.8)) {
                      dot.draw();
                  }
                  if ((current_time >= step_duration)) {
                      step_clock.reset();
                      step_index += 1;
                  }
              } else {
                  continueRoutine = false;
              }
              
              
              // *griddot_resp4* updates
              if (t >= 0.0 && griddot_resp4.status === PsychoJS.Status.NOT_STARTED) {
                // keep track of start time/frame for later
                griddot_resp4.tStart = t;  // (not accounting for frame time here)
                griddot_resp4.frameNStart = frameN;  // exact frame index
                
                // keyboard checking is just starting
                psychoJS.window.callOnFlip(function() { griddot_resp4.clock.reset(); });  // t=0 on next screen flip
                psychoJS.window.callOnFlip(function() { griddot_resp4.start(); }); // start on screen flip
                psychoJS.window.callOnFlip(function() { griddot_resp4.clearEvents(); });
              }
              frameRemains = 0.0 + 20 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
              if (griddot_resp4.status === PsychoJS.Status.STARTED && t >= frameRemains) {
                // keep track of stop time/frame for later
                griddot_resp4.tStop = t;  // not accounting for scr refresh
                griddot_resp4.frameNStop = frameN;  // exact frame index
                // update status
                griddot_resp4.status = PsychoJS.Status.FINISHED;
                frameRemains = 0.0 + 20 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
                if (griddot_resp4.status === PsychoJS.Status.STARTED && t >= frameRemains) {
                  // keep track of stop time/frame for later
                  griddot_resp4.tStop = t;  // not accounting for scr refresh
                  griddot_resp4.frameNStop = frameN;  // exact frame index
                  // update status
                  griddot_resp4.status = PsychoJS.Status.FINISHED;
                  griddot_resp4.status = PsychoJS.Status.FINISHED;
                    }
                  
                }
                
                // if griddot_resp4 is active this frame...
                if (griddot_resp4.status === PsychoJS.Status.STARTED) {
                  let theseKeys = griddot_resp4.getKeys({
                    keyList: typeof ['left','right'] === 'string' ? [['left','right']] : ['left','right'], 
                    waitRelease: false
                  });
                  _griddot_resp4_allKeys = _griddot_resp4_allKeys.concat(theseKeys);
                  if (_griddot_resp4_allKeys.length > 0) {
                    griddot_resp4.keys = _griddot_resp4_allKeys.map((key) => key.name);  // storing all keys
                    griddot_resp4.rt = _griddot_resp4_allKeys.map((key) => key.rt);
                    griddot_resp4.duration = _griddot_resp4_allKeys.map((key) => key.duration);
                  }
                }
                
                // check for quit (typically the Esc key)
                if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
                  return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
                }
                
                // check if the Routine should terminate
                if (!continueRoutine) {  // a component has requested a forced-end of Routine
                  routineForceEnded = true;
                  return Scheduler.Event.NEXT;
                }
                
                continueRoutine = false;  // reverts to True if at least one component still running
                trial_4nComponents.forEach( function(thisComponent) {
                  if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
                    continueRoutine = true;
                  }
                });
                
                // refresh the screen if continuing
                if (continueRoutine && routineTimer.getTime() > 0) {
                  return Scheduler.Event.FLIP_REPEAT;
                } else {
                  return Scheduler.Event.NEXT;
                }
              };
            }
            
            function trial_4nRoutineEnd(snapshot) {
              return async function () {
                //--- Ending Routine 'trial_4n' ---
                trial_4nComponents.forEach( function(thisComponent) {
                  if (typeof thisComponent.setAutoDraw === 'function') {
                    thisComponent.setAutoDraw(false);
                  }
                });
                psychoJS.experiment.addData('trial_4n.stopped', globalClock.getTime());
                // update the trial handler
                if (currentLoop instanceof MultiStairHandler) {
                  currentLoop.addResponse(griddot_resp4.corr, level);
                }
                psychoJS.experiment.addData('griddot_resp4.keys', griddot_resp4.keys);
                if (typeof griddot_resp4.keys !== 'undefined') {  // we had a response
                    psychoJS.experiment.addData('griddot_resp4.rt', griddot_resp4.rt);
                    psychoJS.experiment.addData('griddot_resp4.duration', griddot_resp4.duration);
                    }
                
                griddot_resp4.stop();
                if (routineForceEnded) {
                    routineTimer.reset();} else if (trial_4nMaxDurationReached) {
                    trial_4nClock.add(trial_4nMaxDuration);
                } else {
                    trial_4nClock.add(20.000000);
                }
                // Routines running outside a loop should always advance the datafile row
                if (currentLoop === psychoJS.experiment) {
                  psychoJS.experiment.nextEntry(snapshot);
                }
                return Scheduler.Event.NEXT;
              }
            }
            
            function goodbyeRoutineBegin(snapshot) {
              return async function () {
                TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
                
                //--- Prepare to start Routine 'goodbye' ---
                t = 0;
                frameN = -1;
                continueRoutine = true; // until we're told otherwise
                // keep track of whether this Routine was forcibly ended
                routineForceEnded = false;
                goodbyeClock.reset(routineTimer.getTime());
                routineTimer.add(2.000000);
                goodbyeMaxDurationReached = false;
                // update component parameters for each repeat
                psychoJS.experiment.addData('goodbye.started', globalClock.getTime());
                goodbyeMaxDuration = null
                // keep track of which components have finished
                goodbyeComponents = [];
                goodbyeComponents.push(bye_txt);
                
                goodbyeComponents.forEach( function(thisComponent) {
                  if ('status' in thisComponent)
                    thisComponent.status = PsychoJS.Status.NOT_STARTED;
                   });
                return Scheduler.Event.NEXT;
              }
            }
            
            function goodbyeRoutineEachFrame() {
              return async function () {
                //--- Loop for each frame of Routine 'goodbye' ---
                // get current time
                t = goodbyeClock.getTime();
                frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
                // update/draw components on each frame
                
                // *bye_txt* updates
                if (t >= 0.0 && bye_txt.status === PsychoJS.Status.NOT_STARTED) {
                  // keep track of start time/frame for later
                  bye_txt.tStart = t;  // (not accounting for frame time here)
                  bye_txt.frameNStart = frameN;  // exact frame index
                  
                  bye_txt.setAutoDraw(true);
                }
                
                
                // if bye_txt is active this frame...
                if (bye_txt.status === PsychoJS.Status.STARTED) {
                }
                
                frameRemains = 0.0 + 2 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
                if (bye_txt.status === PsychoJS.Status.STARTED && t >= frameRemains) {
                  // keep track of stop time/frame for later
                  bye_txt.tStop = t;  // not accounting for scr refresh
                  bye_txt.frameNStop = frameN;  // exact frame index
                  // update status
                  bye_txt.status = PsychoJS.Status.FINISHED;
                  bye_txt.setAutoDraw(false);
                }
                
                // check for quit (typically the Esc key)
                if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
                  return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
                }
                
                // check if the Routine should terminate
                if (!continueRoutine) {  // a component has requested a forced-end of Routine
                  routineForceEnded = true;
                  return Scheduler.Event.NEXT;
                }
                
                continueRoutine = false;  // reverts to True if at least one component still running
                goodbyeComponents.forEach( function(thisComponent) {
                  if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
                    continueRoutine = true;
                  }
                });
                
                // refresh the screen if continuing
                if (continueRoutine && routineTimer.getTime() > 0) {
                  return Scheduler.Event.FLIP_REPEAT;
                } else {
                  return Scheduler.Event.NEXT;
                }
              };
            }
            
            function goodbyeRoutineEnd(snapshot) {
              return async function () {
                //--- Ending Routine 'goodbye' ---
                goodbyeComponents.forEach( function(thisComponent) {
                  if (typeof thisComponent.setAutoDraw === 'function') {
                    thisComponent.setAutoDraw(false);
                  }
                });
                psychoJS.experiment.addData('goodbye.stopped', globalClock.getTime());
                if (routineForceEnded) {
                    routineTimer.reset();} else if (goodbyeMaxDurationReached) {
                    goodbyeClock.add(goodbyeMaxDuration);
                } else {
                    goodbyeClock.add(2.000000);
                }
                // Routines running outside a loop should always advance the datafile row
                if (currentLoop === psychoJS.experiment) {
                  psychoJS.experiment.nextEntry(snapshot);
                }
                return Scheduler.Event.NEXT;
              }
            }
            
            function dfhgdfhgRoutineBegin(snapshot) {
              return async function () {
                TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
                
                //--- Prepare to start Routine 'dfhgdfhg' ---
                t = 0;
                frameN = -1;
                continueRoutine = true; // until we're told otherwise
                // keep track of whether this Routine was forcibly ended
                routineForceEnded = false;
                dfhgdfhgClock.reset(routineTimer.getTime());
                routineTimer.add(1.000000);
                dfhgdfhgMaxDurationReached = false;
                // update component parameters for each repeat
                // Disable downloading results to browser 
                psychoJS._saveResults = 0; 
                // Generate filename for results 
                let filename = psychoJS._experiment._experimentName + '_' + 
                psychoJS._experiment._datetime + '.csv'; 
                // Extract data object from experiment 
                let dataObj = psychoJS._experiment._trialsData; 
                // Convert data object to CSV 
                let data = [Object.keys(dataObj[0])].concat(dataObj).map(it => { 
                return Object.values(it).toString() 
                }).join('\n') 
                // Send data to OSF via DataPipe 
                console.log('Saving data...'); 
                fetch('https://pipe.jspsych.org/api/data', { 
                method: 'POST', 
                headers: { 
                'Content-Type': 'application/json', 
                Accept: '*/*', 
                }, 
                body: JSON.stringify({ 
                experimentID: 'ExGdEHf0iNEO', // * обновить, указав experiment ID из DATAPIPE на шаге 4.3 * 
                filename: filename,  
                data: data, 
                }), 
                }).then(response => response.json()).then(data => { 
                // Log response aud force experiment end 
                console.log(data); 
                quitPsychoJS(); 
                }) 
                psychoJS.experiment.addData('dfhgdfhg.started', globalClock.getTime());
                dfhgdfhgMaxDuration = null
                // keep track of which components have finished
                dfhgdfhgComponents = [];
                dfhgdfhgComponents.push(text);
                
                dfhgdfhgComponents.forEach( function(thisComponent) {
                  if ('status' in thisComponent)
                    thisComponent.status = PsychoJS.Status.NOT_STARTED;
                   });
                return Scheduler.Event.NEXT;
              }
            }
            
            function dfhgdfhgRoutineEachFrame() {
              return async function () {
                //--- Loop for each frame of Routine 'dfhgdfhg' ---
                // get current time
                t = dfhgdfhgClock.getTime();
                frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
                // update/draw components on each frame
                
                // *text* updates
                if (t >= 0.0 && text.status === PsychoJS.Status.NOT_STARTED) {
                  // keep track of start time/frame for later
                  text.tStart = t;  // (not accounting for frame time here)
                  text.frameNStart = frameN;  // exact frame index
                  
                  text.setAutoDraw(true);
                }
                
                
                // if text is active this frame...
                if (text.status === PsychoJS.Status.STARTED) {
                }
                
                frameRemains = 0.0 + 1.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
                if (text.status === PsychoJS.Status.STARTED && t >= frameRemains) {
                  // keep track of stop time/frame for later
                  text.tStop = t;  // not accounting for scr refresh
                  text.frameNStop = frameN;  // exact frame index
                  // update status
                  text.status = PsychoJS.Status.FINISHED;
                  text.setAutoDraw(false);
                }
                
                // check for quit (typically the Esc key)
                if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
                  return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
                }
                
                // check if the Routine should terminate
                if (!continueRoutine) {  // a component has requested a forced-end of Routine
                  routineForceEnded = true;
                  return Scheduler.Event.NEXT;
                }
                
                continueRoutine = false;  // reverts to True if at least one component still running
                dfhgdfhgComponents.forEach( function(thisComponent) {
                  if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
                    continueRoutine = true;
                  }
                });
                
                // refresh the screen if continuing
                if (continueRoutine && routineTimer.getTime() > 0) {
                  return Scheduler.Event.FLIP_REPEAT;
                } else {
                  return Scheduler.Event.NEXT;
                }
              };
            }
            
            function dfhgdfhgRoutineEnd(snapshot) {
              return async function () {
                //--- Ending Routine 'dfhgdfhg' ---
                dfhgdfhgComponents.forEach( function(thisComponent) {
                  if (typeof thisComponent.setAutoDraw === 'function') {
                    thisComponent.setAutoDraw(false);
                  }
                });
                psychoJS.experiment.addData('dfhgdfhg.stopped', globalClock.getTime());
                if (routineForceEnded) {
                    routineTimer.reset();} else if (dfhgdfhgMaxDurationReached) {
                    dfhgdfhgClock.add(dfhgdfhgMaxDuration);
                } else {
                    dfhgdfhgClock.add(1.000000);
                }
                // Routines running outside a loop should always advance the datafile row
                if (currentLoop === psychoJS.experiment) {
                  psychoJS.experiment.nextEntry(snapshot);
                }
                return Scheduler.Event.NEXT;
              }
            }
            
            function importConditions(currentLoop) {
              return async function () {
                psychoJS.importAttributes(currentLoop.getCurrentTrial());
                return Scheduler.Event.NEXT;
                };
            }
            
            async function quitPsychoJS(message, isCompleted) {
              // Check for and save orphaned data
              if (psychoJS.experiment.isEntryEmpty()) {
                psychoJS.experiment.nextEntry();
              }
              psychoJS.window.close();
              psychoJS.quit({message: message, isCompleted: isCompleted});
              
              return Scheduler.Event.QUIT;
            }
