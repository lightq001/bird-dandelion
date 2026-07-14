/*
 * 飞鸟蒲公英 / Bird Dandelion
 * 以约 350 只微型飞鸟共同构成蒲公英冠毛，并赋予轻柔的呼吸与漂浮动画。
 */

//===配置参数区===
// 所有适合在创作过程中调整的视觉、运动与数量参数均集中于此。
const CONFIG = Object.freeze({
  canvas: {
    width: 600,
    height: 800,
    pixelDensity: 2,
    frameRate: 60,
    backgroundColor: '#3168B5',
  },

  grain: {
    seed: 3168,
    count: 2600,
    minSize: 0.35,
    maxSize: 1.55,
    minAlpha: 10,
    maxAlpha: 54,
    brightStarCount: 70,
    brightStarMinSize: 1.0,
    brightStarMaxSize: 2.2,
    brightStarMinAlpha: 36,
    brightStarMaxAlpha: 92,
    twinkleSpeed: 0.018,
    twinkleAmount: 0.28,
  },

  flower: {
    centerX: 300,
    centerY: 320,
    birdCount: 350,
    maxRadius: 205,
    goldenAngleDegrees: 137.50776405003785,
    startAngleDegrees: -90,
    vogelIndexOffset: 0.5,
    seed: 20260714,
    breatheAmount: 2.4,
    breatheSpeed: 0.012,
    swayAmplitude: 14,
    swaySpeed: 0.018,
  },

  bird: {
    color: '#D2E9FF',
    glowColor: '#A0CFFF88',
    minScale: 0.42,
    maxScale: 1.22,
    scaleDistributionExponent: 1.55,
    minAlpha: 125,
    maxAlpha: 255,
    minGlowScale: 0.45,
    maxGlowScale: 1.25,
    glowBlur: 8,
    glowPassAlpha: 0.55,
    flapSpeedMin: 0.022,
    flapSpeedMax: 0.052,
    // 水平压缩与舒展的幅度，用于模拟翅膀扇动。
    flapAmount: 0.18,
    driftAmount: 1.45,
    driftNoiseScale: 0.008,
    orientationOffsetDegrees: 0,
    orientationJitterDegrees: 18,
    // 确认版：小头、双翼向后弯曲的抽象仙燕；局部 +X 为飞行方向。
    shape: {
      noseX: 4.7,
      headControlX: 4.05,
      headHalfWidth: 0.48,
      shoulderX: 2.55,
      shoulderHalfWidth: 0.9,
      upperLeadingControl1X: 1.15,
      upperLeadingControl1Y: 3.8,
      upperLeadingControl2X: -2.35,
      upperLeadingControl2Y: 6.25,
      upperWingTipX: -6.55,
      upperWingTipY: 7.2,
      upperTrailingControl1X: -3.15,
      upperTrailingControl1Y: 5.15,
      upperTrailingControl2X: -0.25,
      upperTrailingControl2Y: 2.55,
      upperWingInnerX: -0.48,
      upperWingInnerY: 0.62,
      tailRootX: -3.25,
      tailRootY: 0.58,
      tailOuterX: -4.55,
      tailOuterY: 1.42,
      tailNotchX: -3.92,
      lowerWingInnerX: -0.48,
      lowerWingInnerY: 0.62,
      lowerTrailingControl1X: -0.25,
      lowerTrailingControl1Y: 2.55,
      lowerTrailingControl2X: -3.15,
      lowerTrailingControl2Y: 5.15,
      lowerWingTipX: -6.55,
      lowerWingTipY: 7.2,
      lowerLeadingControl1X: -2.35,
      lowerLeadingControl1Y: 6.25,
      lowerLeadingControl2X: 1.15,
      lowerLeadingControl2Y: 3.8,
    },
  },

  core: {
    diameter: 27,
    color: '#F49B9B',
    innerColor: '#FFD0CA',
    glowColor: '#F49B9B',
    glowBlur: 26,
    glowLayers: 4,
    glowExpansion: 8,
    pulseAmount: 1.7,
    pulseSpeed: 0.026,
    highlightOffsetX: -4,
    highlightOffsetY: -5,
    highlightDiameter: 6,
    highlightAlpha: 150,
  },

  stem: {
    color: '#84A56F',
    width: 5.2,
    highlightColor: '#AFC69A',
    highlightWidth: 1.15,
    startOffsetY: 11,
    endX: 334,
    endY: 820,
    control1X: 292,
    control1Y: 470,
    control2X: 355,
    control2Y: 620,
    glowBlur: 7,
    glowAlpha: 0.24,
    control1SwayRatio: 0.72,
    control2SwayRatio: 0.28,
  },

  flight: {
    globalDelayFrames: 180,
    takeoffDelayMinFrames: 0,
    takeoffDelayMaxFrames: 300,
    launchAngleDegrees: -45,
    launchAngleJitterDegrees: 11,
    launchSpeedMin: 1.15,
    launchSpeedMax: 2.25,
    accelerationX: 0.006,
    accelerationY: -0.004,
    turbulenceAmount: 0.012,
    turbulenceSpeed: 0.035,
    maxSpeed: 3.8,
    headingOffsetDegrees: 0,
  },

  motion: {
    reducedMotionFrame: 0,
    phaseCycle: 10000,
    mouseInfluenceRadius: 145,
    mouseRepelAmount: 8,
    mouseEase: 0.08,
  },
});

// === 全局作品实例 ============================================================
let artwork;

/** p5.js 初始化入口。 */
function setup() {
  const canvas = createCanvas(CONFIG.canvas.width, CONFIG.canvas.height);
  pixelDensity(CONFIG.canvas.pixelDensity);
  frameRate(CONFIG.canvas.frameRate);
  canvas.attribute('aria-label', '由数百只浅蓝色飞鸟组成的发光蒲公英');
  artwork = new BirdDandelionArtwork(CONFIG);
}

/** p5.js 逐帧绘制入口。 */
function draw() {
  artwork.updateAndRender();
}

/** 点击画面后重新生成同一构图下的鸟群细节。 */
function mousePressed() {
  artwork.regenerate();
}

/** 整体作品的编排器：管理背景、花茎、鸟群花冠与花心。 */
class BirdDandelionArtwork {
  constructor(config) {
    this.config = config;
    this.time = config.motion.reducedMotionFrame;
    this.elapsedFrames = config.motion.reducedMotionFrame;
    this.mouseEnergy = 0;
    this.background = new StarGrainField(config);
    this.stem = new CurvedStem(config);
    this.head = new BirdFlowerHead(config);
    this.core = new GlowingCore(config);
  }

  updateAndRender() {
    this.elapsedFrames += 1;
    this.time = (this.time + 1) % this.config.motion.phaseCycle;
    this.mouseEnergy = lerp(
      this.mouseEnergy,
      this.isPointerInside() ? 1 : 0,
      this.config.motion.mouseEase,
    );

    const swayX =
      sin(this.time * this.config.flower.swaySpeed) *
      this.config.flower.swayAmplitude;
    const breathY =
      sin(this.time * this.config.flower.breatheSpeed) *
      this.config.flower.breatheAmount;

    background(this.config.canvas.backgroundColor);
    this.background.render(this.time);
    this.stem.render(swayX, breathY);
    this.head.render(
      this.time,
      this.elapsedFrames,
      this.mouseEnergy,
      swayX,
      breathY,
    );
    this.core.render(this.time, swayX, breathY);
  }

  isPointerInside() {
    return (
      mouseX >= 0 &&
      mouseX <= this.config.canvas.width &&
      mouseY >= 0 &&
      mouseY <= this.config.canvas.height
    );
  }

  regenerate() {
    this.head.regenerate(this.elapsedFrames);
  }
}

/** 预生成的星空颗粒层，避免每帧随机闪烁造成视觉噪音。 */
class StarGrainField {
  constructor(config) {
    this.config = config;
    this.points = [];
    this.generate();
  }

  generate() {
    const { grain, canvas } = this.config;
    randomSeed(grain.seed);

    for (let index = 0; index < grain.count; index += 1) {
      this.points.push({
        x: random(canvas.width),
        y: random(canvas.height),
        size: random(grain.minSize, grain.maxSize),
        alpha: random(grain.minAlpha, grain.maxAlpha),
        phase: random(TWO_PI),
        bright: false,
      });
    }

    for (let index = 0; index < grain.brightStarCount; index += 1) {
      this.points.push({
        x: random(canvas.width),
        y: random(canvas.height),
        size: random(grain.brightStarMinSize, grain.brightStarMaxSize),
        alpha: random(grain.brightStarMinAlpha, grain.brightStarMaxAlpha),
        phase: random(TWO_PI),
        bright: true,
      });
    }
  }

  render(time) {
    const { grain } = this.config;
    noStroke();

    for (const point of this.points) {
      const twinkle = point.bright
        ? 1 + sin(point.phase + time * grain.twinkleSpeed) * grain.twinkleAmount
        : 1;
      fill(255, point.alpha * twinkle);
      square(point.x, point.y, point.size);
    }
  }
}

/** 使用三次贝塞尔曲线绘制花茎及细微高光。 */
class CurvedStem {
  constructor(config) {
    this.config = config;
  }

  render(swayX, breathY) {
    const { flower, stem } = this.config;
    const startX = flower.centerX + swayX;
    const startY = flower.centerY + breathY + stem.startOffsetY;
    const control1X = stem.control1X + swayX * stem.control1SwayRatio;
    const control2X = stem.control2X + swayX * stem.control2SwayRatio;

    push();
    noFill();
    strokeCap(ROUND);
    drawingContext.shadowColor = this.withAlpha(stem.color, stem.glowAlpha);
    drawingContext.shadowBlur = stem.glowBlur;
    stroke(stem.color);
    strokeWeight(stem.width);
    bezier(
      startX,
      startY,
      control1X,
      stem.control1Y,
      control2X,
      stem.control2Y,
      stem.endX,
      stem.endY,
    );

    drawingContext.shadowBlur = 0;
    stroke(stem.highlightColor);
    strokeWeight(stem.highlightWidth);
    bezier(
      startX - stem.highlightWidth,
      startY,
      control1X - stem.highlightWidth,
      stem.control1Y,
      control2X - stem.highlightWidth,
      stem.control2Y,
      stem.endX - stem.highlightWidth,
      stem.endY,
    );
    pop();
  }

  withAlpha(hexColor, alphaRatio) {
    const parsed = color(hexColor);
    parsed.setAlpha(alphaRatio * 255);
    return parsed.toString();
  }
}

/**
 * 管理构成蒲公英冠毛的全部飞鸟。
 * 鸟群位置严格使用 Vogel's Phyllotaxis（黄金角叶序）生成：
 *   θ(n) = θ₀ + n × 137.5077…°
 *   r(n) = c × √(n + offset)
 * 其中 c 根据配置的最大半径与鸟数自动求得，从而形成均匀的自然螺旋圆盘。
 */
class BirdFlowerHead {
  constructor(config) {
    this.config = config;
    this.generation = 0;
    this.birds = [];
    this.regenerate(config.motion.reducedMotionFrame);
  }

  regenerate(sequenceStartFrame) {
    const { flower, bird, flight } = this.config;
    this.birds = [];
    randomSeed(flower.seed + this.generation);
    noiseSeed(flower.seed + this.generation);

    const goldenAngle = radians(flower.goldenAngleDegrees);
    const startAngle = radians(flower.startAngleDegrees);
    const orientationOffset = radians(bird.orientationOffsetDegrees);
    const orientationJitter = radians(bird.orientationJitterDegrees);
    const outerIndex = flower.birdCount - 1 + flower.vogelIndexOffset;
    const radialScale = flower.maxRadius / sqrt(outerIndex);

    for (let index = 0; index < flower.birdCount; index += 1) {
      // Vogel 公式：黄金角控制相邻元素转角，平方根半径保证面积密度均匀。
      const angle = startAngle + index * goldenAngle;
      const radius = radialScale * sqrt(index + flower.vogelIndexOffset);
      const x = cos(angle) * radius;
      const y = sin(angle) * radius;
      const facing =
        angle +
        orientationOffset +
        random(-orientationJitter, orientationJitter);

      this.birds.push(
        new TinyBird(this.config, {
          x,
          y,
          angle: facing,
          scale: lerp(
            bird.minScale,
            bird.maxScale,
            pow(random(), bird.scaleDistributionExponent),
          ),
          phase: random(TWO_PI),
          flapSpeed: random(bird.flapSpeedMin, bird.flapSpeedMax),
          noiseOffset: random(this.config.motion.phaseCycle),
          takeoffFrame:
            sequenceStartFrame +
            flight.globalDelayFrames +
            random(
              flight.takeoffDelayMinFrames,
              flight.takeoffDelayMaxFrames,
            ),
          launchAngle: radians(
            flight.launchAngleDegrees +
            random(
              -flight.launchAngleJitterDegrees,
              flight.launchAngleJitterDegrees,
            ),
          ),
          launchSpeed: random(flight.launchSpeedMin, flight.launchSpeedMax),
          turbulencePhase: random(TWO_PI),
        }),
      );
    }

    this.birds.sort((first, second) => first.scale - second.scale);
    this.generation += 1;
  }

  render(time, elapsedFrames, mouseEnergy, swayX, breathY) {
    const { flower } = this.config;
    const centerX = flower.centerX + swayX;
    const centerY = flower.centerY + breathY;

    for (const bird of this.birds) {
      bird.updateAndRender(
        time,
        elapsedFrames,
        mouseEnergy,
        centerX,
        centerY,
      );
    }
  }
}

/** 单只微型飞鸟：用短躯干与一对折线翼构成清晰的飞行剪影。 */
class TinyBird {
  constructor(config, state) {
    this.config = config;
    Object.assign(this, state);
    this.isFlying = false;
    this.flightX = 0;
    this.flightY = 0;
    this.velocityX = 0;
    this.velocityY = 0;
    this.flightAge = 0;
  }

  updateAndRender(time, elapsedFrames, mouseEnergy, worldCenterX, worldCenterY) {
    const { bird, motion } = this.config;
    const driftX = map(
      noise(this.noiseOffset + time * bird.driftNoiseScale),
      0,
      1,
      -bird.driftAmount,
      bird.driftAmount,
    );
    const driftY = map(
      noise(this.noiseOffset + motion.phaseCycle + time * bird.driftNoiseScale),
      0,
      1,
      -bird.driftAmount,
      bird.driftAmount,
    );
    const repulsion = this.pointerRepulsion(worldCenterX, worldCenterY, mouseEnergy);
    const attachedX = worldCenterX + this.x + driftX + repulsion.x;
    const attachedY = worldCenterY + this.y + driftY + repulsion.y;

    if (!this.isFlying && elapsedFrames >= this.takeoffFrame) {
      this.launch(attachedX, attachedY);
    }

    if (this.isFlying) {
      this.updateFlight();
    }

    const renderX = this.isFlying ? this.flightX : attachedX;
    const renderY = this.isFlying ? this.flightY : attachedY;
    const heading = this.isFlying
      ? atan2(this.velocityY, this.velocityX) +
        radians(this.config.flight.headingOffsetDegrees)
      : this.angle;
    // 附着在花冠上时保持静止；只有起飞后才开始横向收拢、展开。
    const horizontalWingScale = this.isFlying
      ? 1 + sin(this.phase + time * this.flapSpeed) * bird.flapAmount
      : 1;
    const depthRatio = map(
      this.scale,
      bird.minScale,
      bird.maxScale,
      0,
      1,
    );
    const silhouetteColor = color(bird.color);
    silhouetteColor.setAlpha(
      lerp(bird.minAlpha, bird.maxAlpha, depthRatio),
    );
    const depthGlow =
      bird.glowBlur *
      lerp(bird.minGlowScale, bird.maxGlowScale, depthRatio);

    push();
    translate(renderX, renderY);
    rotate(heading);
    scale(this.scale * horizontalWingScale, this.scale);
    noStroke();
    fill(silhouetteColor);
    drawingContext.shadowColor = bird.glowColor;
    drawingContext.shadowBlur = depthGlow;
    this.drawSilhouette(bird.shape);
    drawingContext.shadowBlur = 0;
    pop();
  }

  /** 绘制头朝局部 +X、双翼后掠的抽象仙燕闭合剪影。 */
  drawSilhouette(shape) {
    beginShape();
    vertex(shape.noseX, 0);
    bezierVertex(
      shape.headControlX,
      -shape.headHalfWidth,
      shape.shoulderX,
      -shape.shoulderHalfWidth,
      shape.shoulderX,
      -shape.shoulderHalfWidth,
    );
    bezierVertex(
      shape.upperLeadingControl1X,
      -shape.upperLeadingControl1Y,
      shape.upperLeadingControl2X,
      -shape.upperWingTipY,
      shape.upperWingTipX,
      -shape.upperWingTipY,
    );
    bezierVertex(
      shape.upperTrailingControl1X,
      -shape.upperTrailingControl1Y,
      shape.upperTrailingControl2X,
      -shape.upperTrailingControl2Y,
      shape.upperWingInnerX,
      -shape.upperWingInnerY,
    );
    vertex(shape.tailRootX, -shape.tailRootY);
    vertex(shape.tailOuterX, -shape.tailOuterY);
    vertex(shape.tailNotchX, 0);
    vertex(shape.tailOuterX, shape.tailOuterY);
    vertex(shape.tailRootX, shape.tailRootY);
    vertex(shape.lowerWingInnerX, shape.lowerWingInnerY);
    bezierVertex(
      shape.lowerTrailingControl1X,
      shape.lowerTrailingControl1Y,
      shape.lowerTrailingControl2X,
      shape.lowerTrailingControl2Y,
      shape.lowerWingTipX,
      shape.lowerWingTipY,
    );
    bezierVertex(
      shape.lowerLeadingControl1X,
      shape.lowerLeadingControl1Y,
      shape.lowerLeadingControl2X,
      shape.lowerLeadingControl2Y,
      shape.shoulderX,
      shape.shoulderHalfWidth,
    );
    bezierVertex(
      shape.shoulderX,
      shape.shoulderHalfWidth,
      shape.headControlX,
      shape.headHalfWidth,
      shape.noseX,
      0,
    );
    endShape(CLOSE);
  }

  /** 在鸟当前所在的世界坐标启动飞行。 */
  launch(startX, startY) {
    this.isFlying = true;
    this.flightX = startX;
    this.flightY = startY;
    this.velocityX = cos(this.launchAngle) * this.launchSpeed;
    this.velocityY = sin(this.launchAngle) * this.launchSpeed;
    this.flightAge = 0;
  }

  /** 根据加速度与轻微湍流更新速度和位置。 */
  updateFlight() {
    const { flight } = this.config;
    const turbulenceAngle =
      this.turbulencePhase + this.flightAge * flight.turbulenceSpeed;

    this.velocityX +=
      flight.accelerationX + cos(turbulenceAngle) * flight.turbulenceAmount;
    this.velocityY +=
      flight.accelerationY + sin(turbulenceAngle) * flight.turbulenceAmount;

    const speed = sqrt(
      this.velocityX * this.velocityX +
      this.velocityY * this.velocityY,
    );
    if (speed > flight.maxSpeed) {
      const speedRatio = flight.maxSpeed / speed;
      this.velocityX *= speedRatio;
      this.velocityY *= speedRatio;
    }

    this.flightX += this.velocityX;
    this.flightY += this.velocityY;
    this.flightAge += 1;
  }

  pointerRepulsion(worldCenterX, worldCenterY, mouseEnergy) {
    const { motion } = this.config;
    const worldX = worldCenterX + this.x;
    const worldY = worldCenterY + this.y;
    const dx = worldX - mouseX;
    const dy = worldY - mouseY;
    const distance = sqrt(dx * dx + dy * dy);

    if (distance <= 0 || distance >= motion.mouseInfluenceRadius) {
      return { x: 0, y: 0 };
    }

    const strength =
      (1 - distance / motion.mouseInfluenceRadius) *
      motion.mouseRepelAmount *
      mouseEnergy;
    return {
      x: (dx / distance) * strength,
      y: (dy / distance) * strength,
    };
  }
}

/** 发光粉色花心，使用多层半透明圆与画布阴影塑造柔光。 */
class GlowingCore {
  constructor(config) {
    this.config = config;
  }

  render(time, swayX, breathY) {
    const { flower, core } = this.config;
    const pulse = sin(time * core.pulseSpeed) * core.pulseAmount;
    const diameter = core.diameter + pulse;

    push();
    translate(flower.centerX + swayX, flower.centerY + breathY);
    noStroke();
    drawingContext.shadowColor = core.glowColor;
    drawingContext.shadowBlur = core.glowBlur;

    for (let layer = core.glowLayers; layer > 0; layer -= 1) {
      const layerRatio = layer / core.glowLayers;
      const glow = color(core.glowColor);
      glow.setAlpha((1 - layerRatio) * 45 + 8);
      fill(glow);
      circle(0, 0, diameter + layer * core.glowExpansion);
    }

    fill(core.color);
    circle(0, 0, diameter);
    drawingContext.shadowBlur = 0;
    const highlight = color(core.innerColor);
    highlight.setAlpha(core.highlightAlpha);
    fill(highlight);
    circle(
      core.highlightOffsetX,
      core.highlightOffsetY,
      core.highlightDiameter,
    );
    pop();
  }
}
