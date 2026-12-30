// The object is the photo itself. The answer is lying on the ground in it: the shadow of whoever holds the camera.
const COVERS = {
  A: () => page() + print(536, 830, 930, 1180, oldPhoto(), { a: -2, dx: 50, dy: 412, k: .95, margin: 330 }) + text(530, 1610, 'അമ്മ എവിടെ?', 142, '#b3203f', { max: 860 }),
};
