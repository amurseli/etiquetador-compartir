import React, { useState, useRef, useEffect } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertCircle,
  Upload,
  Download,
  Trash2,
  ZoomIn,
  MoveVertical,
  HelpCircle
} from 'lucide-react';
import {
  Alert,
  AlertDescription
} from "@/components/ui/alert";

const HeroSection = () => {
  // State for rating, color, and image
  const [rating, setRating] = useState("Falso");
  const [customRating, setCustomRating] = useState("");
  const [customColor, setCustomColor] = useState("#00FF00");
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [watermarkedImage, setWatermarkedImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [watermarkScale, setWatermarkScale] = useState(100); 
  const [watermarkPositionY, setWatermarkPositionY] = useState(50); 
  const [outputResolution, setOutputResolution] = useState("original");
  const [customWidth, setCustomWidth] = useState(1280);
  const [customHeight, setCustomHeight] = useState(720);
  const [isCustomRating, setIsCustomRating] = useState(false);

  const fileInputRef = useRef(null);
  const canvasRef = useRef(null);

  // Color mapping with better UX-friendly colors
  const colorMap = {
    "Verdadero": "#4eea91",
    "Falso": "#f72d54",
    "Engañoso": "#f76539",
    "Insostenible": "#f76539",
    "custom": customColor
  };

  // Color names for better feedback
  const colorNames = {
    "Verdadero": "verde",
    "Falso": "rojo",
    "Engañoso": "naranja",
    "Insostenible": "naranja",
    "custom": "personalizado"
  };

  // Get the current color based on rating
  const getCurrentColor = () => {
    return isCustomRating ? customColor : colorMap[rating];
  };

  // Get the current rating text
  const getRatingText = () => {
    return isCustomRating ? customRating : rating;
  };

  // Determine if text should be black or white based on background color
  const getTextColor = (bgColor) => {
    // Convert hex to RGB
    let r = parseInt(bgColor.slice(1, 3), 16);
    let g = parseInt(bgColor.slice(3, 5), 16);
    let b = parseInt(bgColor.slice(5, 7), 16);

    // Calculate luminance (perceived brightness)
    // Using the formula: 0.299*R + 0.587*G + 0.114*B
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    // Use white text for dark backgrounds, black text for light backgrounds
    return luminance > 0.5 ? "#000000" : "#FFFFFF";
  };

  // Reset the application state
  const handleReset = () => {
    setImage(null);
    setPreviewUrl(null);
    setWatermarkedImage(null);
    setErrorMessage("");
    // Clear the file input value to allow re-uploading the same file
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  // Handle file selection
  const handleFileChange = (e) => {
    setErrorMessage("");
    const file = e.target.files[0];
    if (file && file.type.match('image.*')) {
      setIsProcessing(true);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target.result);
      };
      reader.onerror = () => {
        setErrorMessage("No se pudo leer el archivo. Intenta con otra imagen.");
        setIsProcessing(false);
      };
      reader.readAsDataURL(file);
    } else if (file) {
      setErrorMessage("Por favor selecciona un archivo de imagen válido (JPG, PNG, etc.)");
    }
  };

  // Handle drag and drop
  const handleDrop = (e) => {
    e.preventDefault();
    setErrorMessage("");
    const file = e.dataTransfer.files[0];
    if (file && file.type.match('image.*')) {
      setIsProcessing(true);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target.result);
      };
      reader.onerror = () => {
        setErrorMessage("No se pudo leer el archivo. Intenta con otra imagen.");
        setIsProcessing(false);
      };
      reader.readAsDataURL(file);
    } else if (file) {
      setErrorMessage("Por favor selecciona un archivo de imagen válido (JPG, PNG, etc.)");
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // Generate watermarked image
  useEffect(() => {
    if (image && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const img = new Image();

      img.onload = () => {
        try {
          let canvasWidth, canvasHeight;
          let offsetX = 0;

          // Check if it's a vertical image (height > width)
          const isVertical = img.height > img.width;

          if (isVertical) {
            // For vertical images, set canvas to square with the height as the dimension
            canvasWidth = img.height;
            canvasHeight = img.height;
            // Calculate horizontal offset to center the image
            offsetX = (canvasWidth - img.width) / 2;
          } else {
            // For horizontal or square images, use original dimensions
            canvasWidth = img.width;
            canvasHeight = img.height;
          }

          // Set canvas dimensions
          canvas.width = canvasWidth;
          canvas.height = canvasHeight;

          // Fill with white background
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, canvasWidth, canvasHeight);

          // Remove border logic from here as we'll apply it after resizing

          // Draw the original image centered
          ctx.drawImage(
            img,
            offsetX,
            0,
            img.width - (isVertical ? 0 : 0),
            img.height - 0
          );

          // Get the current color for the watermark
          const currentColor = getCurrentColor();

          // Calculate base font size based on canvas height and scale
          const scaleFactor = watermarkScale / 100;
          const baseFontSize = Math.max(canvasHeight * 0.12, 20); // 6% of height, minimum 20px
          const fontSize = baseFontSize * scaleFactor;

          // Set font for text measurement
          ctx.font = `bold ${fontSize}px Arial`;

          // Get the rating text
          const text = getRatingText();

          // Measure text dimensions
          const textMetrics = ctx.measureText(text);
          const textWidth = textMetrics.width;

          // Calculate box dimensions based on text
          const horizontalPadding = fontSize * 0.8; // Padding relative to font size
          const verticalPadding = fontSize * 0.4;   // Smaller vertical padding
          const boxWidth = textWidth + (horizontalPadding * 2);
          const boxHeight = fontSize + (verticalPadding * 2);

          // Center the watermark
          const x = (canvasWidth - boxWidth) / 2;
          // Use watermarkPositionY to calculate vertical position
          const minY = boxHeight / 2; // Minimum Y to keep watermark fully visible at top
          const maxY = canvasHeight - (boxHeight / 2); // Maximum Y to keep watermark fully visible at bottom
          const y = minY + ((maxY - minY) * (watermarkPositionY / 100)) - (boxHeight / 2);

          // Draw the watermark box
          ctx.fillStyle = currentColor;
          ctx.globalAlpha = 0.9;
          ctx.fillRect(x, y, boxWidth, boxHeight);

          // Add rating text (centered in the box)
          const textColor = getTextColor(currentColor);
          ctx.globalAlpha = 1.0;
          ctx.fillStyle = textColor;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(text, canvasWidth / 2, y + (boxHeight / 2));

          // If not resizing, apply border to original canvas
          if (outputResolution === "original") {
            // Define border thickness (about 5% of the smaller dimension)
            const borderThickness = Math.max(Math.min(canvasWidth, canvasHeight) * 0.05, 20);

            // Add border to the original image
            ctx.fillStyle = currentColor;
            ctx.globalAlpha = 1.0; // Fully opaque border

            // Save current canvas to temporary canvas
            const tempCanvas = document.createElement('canvas');
            tempCanvas.width = canvasWidth;
            tempCanvas.height = canvasHeight;
            const tempCtx = tempCanvas.getContext('2d');
            tempCtx.drawImage(canvas, 0, 0);

            // Clear canvas and draw border
            ctx.clearRect(0, 0, canvasWidth, canvasHeight);

            // Fill with white background
            ctx.fillStyle = "#FFFFFF";
            ctx.fillRect(0, 0, canvasWidth, canvasHeight);

            // Draw the border (top, bottom, left, right)
            ctx.fillStyle = currentColor;
            // Top border
            ctx.fillRect(0, 0, canvasWidth, borderThickness);
            // Bottom border
            ctx.fillRect(0, canvasHeight - borderThickness, canvasWidth, borderThickness);
            // Left border
            ctx.fillRect(0, borderThickness, borderThickness, canvasHeight - (borderThickness * 2));
            // Right border
            ctx.fillRect(canvasWidth - borderThickness, borderThickness, borderThickness, canvasHeight - (borderThickness * 2));

            // Draw the image from temp canvas to the main canvas with inset
            ctx.drawImage(
              tempCanvas,
              0, 0, canvasWidth, canvasHeight,
              borderThickness, borderThickness, canvasWidth - (borderThickness * 2), canvasHeight - (borderThickness * 2)
            );

            // Update the preview URL for original size with border
            setWatermarkedImage(canvas.toDataURL('image/png'));
            setIsProcessing(false);
            return;
          }

          // Resize image if a specific output resolution is selected
          if (outputResolution !== "original") {
            const targetDimensions = getTargetDimensions();

            if (targetDimensions) {
              const { width: targetWidth, height: targetHeight } = targetDimensions;

              // Create a temporary canvas for resizing
              const resizeCanvas = document.createElement('canvas');
              resizeCanvas.width = targetWidth;
              resizeCanvas.height = targetHeight;
              const resizeCtx = resizeCanvas.getContext('2d');

              // Fill with white background
              resizeCtx.fillStyle = "#FFFFFF";
              resizeCtx.fillRect(0, 0, targetWidth, targetHeight);

              // Calculate the scaling factor to maintain aspect ratio
              const sourceRatio = canvasWidth / canvasHeight;
              const targetRatio = targetWidth / targetHeight;

              let newWidth, newHeight, offsetX, offsetY;

              // Determine whether to fit by width or height
              if (sourceRatio > targetRatio) {
                // Source is wider than target (fit by width)
                newWidth = targetWidth;
                newHeight = newWidth / sourceRatio;
                offsetX = 0;
                offsetY = (targetHeight - newHeight) / 2;
              } else {
                // Source is taller than target (fit by height)
                newHeight = targetHeight;
                newWidth = newHeight * sourceRatio;
                offsetX = (targetWidth - newWidth) / 2;
                offsetY = 0;
              }

              // Draw the processed image onto the new canvas at the calculated position and size
              resizeCtx.drawImage(
                canvas,
                0, 0, canvasWidth, canvasHeight,
                offsetX, offsetY, newWidth, newHeight
              );

              // Define border thickness (about 5% of the smaller dimension)
              const borderThickness = Math.max(Math.min(targetWidth, targetHeight) * 0.05, 20);

              // Add border to the final resized image
              resizeCtx.fillStyle = currentColor;
              resizeCtx.globalAlpha = 1.0; // Fully opaque border

              // Draw the border (top, bottom, left, right)
              // Top border
              resizeCtx.fillRect(0, 0, targetWidth, borderThickness);
              // Bottom border
              resizeCtx.fillRect(0, targetHeight - borderThickness, targetWidth, borderThickness);
              // Left border
              resizeCtx.fillRect(0, borderThickness, borderThickness, targetHeight - (borderThickness * 2));
              // Right border
              resizeCtx.fillRect(targetWidth - borderThickness, borderThickness, borderThickness, targetHeight - (borderThickness * 2));

              // Use the resized canvas for the output
              setWatermarkedImage(resizeCanvas.toDataURL('image/png'));
              setIsProcessing(false);
              return; // Exit early as we've already set the watermarked image
            }
          }

          // If no resizing or if something went wrong, use the original processed canvas
          setWatermarkedImage(canvas.toDataURL('image/png'));
          setIsProcessing(false);
        } catch (error) {
          console.error(error);
          setErrorMessage("Hubo un problema al procesar la imagen. Intenta con otra imagen.");
          setIsProcessing(false);
        }
      };

      img.onerror = () => {
        setErrorMessage("No se pudo cargar la imagen. Verifica que sea un formato válido.");
        setIsProcessing(false);
      };

      img.src = image;
    }
  }, [image, rating, customRating, customColor, watermarkScale, watermarkPositionY, outputResolution, customWidth, customHeight]);

  // Handle download
  const handleDownload = () => {
    if (watermarkedImage) {
      const link = document.createElement('a');
      link.href = watermarkedImage;
      // Create a more descriptive filename
      const ratingForFilename = getRatingText().toLowerCase().replace(/\s+/g, '-');
      const colorName = colorNames[isCustomRating ? "custom" : rating];
      link.download = `imagen-${ratingForFilename}-${colorName}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  // Trigger file input click
  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  // Format scale for display (1x, 2x, etc.)
  const formatScale = (value) => {
    const scale = value / 100;
    return `${scale}x`;
  };

  // Get target dimensions based on selected resolution
  const getTargetDimensions = () => {
    switch (outputResolution) {
      case "article":
        return { width: 1280, height: 720 };
      case "fullhd":
        return { width: 1920, height: 1080 };
      case "square":
        return { width: 1080, height: 1080 };
      case "social":
        return { width: 1200, height: 630 };
      case "custom":
        return { width: customWidth, height: customHeight };
      default:
        return null; // Original size
    }
  };

  return (
    <div className="container mx-auto py-8 mt-6 px-4 max-w-6xl ">
      <div className="flex flex-col space-y-6 mx-auto">
        {/* Title and Description */}
        <div className="flex flex-col space-y-4 max-w-xl">
          <h1 className="text-5xl font-bold tracking-tight">
            Etiquetas para verificaciones
          </h1>
        </div>
        <div className="border-t border-black"></div>

        {/* Main Functionality */}
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Left Column (1/3): Controls */}
            <div className="md:col-span-1 space-y-6">
              {/* Rating Selection - Simplified UI with combined rating+color */}
              <div>
                <p className="text-lg text-gray-600">
                  Permite añadir etiquetas con calificaciones a las imágenes de forma automática y personalizar el texto, el color y el tamaño.
                </p>
              </div>
              <div className="md:col-span-1 space-y-6">
                <Label className="text-base font-medium font-bold">
                  Seleccionar la calificación
                  {/* Rating System Help Button */}
                  <div className="inline">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="px-2 mx-2">
                          <HelpCircle size={16} />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                          <DialogTitle>Sistema de calificaciones de Chequeado</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-2">
                          <div className="space-y-2">
                            <h3 className="text-lg font-semibold flex items-center text-red-500">
                              <span className="mr-2">✗</span> FALSO
                            </h3>
                            <p className="text-sm text-gray-600">
                              Todo el contenido compartido ha demostrado ser falso, al ser contrastado con los actores involucrados y las fuentes y datos más serios y confiables.
                            </p>
                          </div>

                          <div className="space-y-2">
                            <h3 className="text-lg font-semibold flex items-center text-orange-500">
                              <span className="mr-2">⚠</span> ENGAÑOSO
                            </h3>
                            <p className="text-sm text-gray-600">
                              Parte del contenido compartido puede coincidir con ciertos datos verdaderos, pero —intencionalmente o no— fue manipulado para generar un mensaje en particular.
                            </p>
                          </div>

                          <div className="space-y-2">
                            <h3 className="text-lg font-semibold flex items-center text-green-500">
                              <span className="mr-2">✓</span> VERDADERO
                            </h3>
                            <p className="text-sm text-gray-600">
                              Todo el contenido compartido ha demostrado ser verdadero, al ser contrastado con los actores involucrados y las fuentes y datos más serios y confiables.
                            </p>
                          </div>

                          <div className="space-y-2">
                            <h3 className="text-lg font-semibold flex items-center text-orange-500">
                              <span className="mr-2">⚠</span> INSOSTENIBLE
                            </h3>
                            <p className="text-sm text-gray-600">
                              El contenido compartido contiene afirmaciones que surgen de investigaciones con falta de sustento o graves errores metodológicos, o resulta imposible de chequear.
                            </p>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>


                </Label>

                <div className="grid grid-cols-2 gap-3">
                  {/* Falso Button */}
                  <Button
                    type="button"
                    variant="secondary-outline"
                    size="lg"
                    onClick={() => {
                      setRating("Falso");
                      setIsCustomRating(false);
                    }}
                    className={`h-12 ${!isCustomRating && rating === "Falso"
                      ? 'ring-2 ring-red-300 ring-offset-2'
                      : ''}`}
                    style={{
                      backgroundColor: !isCustomRating && rating === "Falso" ? colorMap["Falso"] : undefined,
                      color: !isCustomRating && rating === "Falso" ? "#FFFFFF" : undefined
                    }}
                  >
                    <span className="mr-2">✗</span> Falso
                  </Button>

                  {/* Engañoso Button */}
                  <Button
                    type="button"
                    variant="secondary-outline"
                    size="lg"
                    onClick={() => {
                      setRating("Engañoso");
                      setIsCustomRating(false);
                    }}
                    className={`h-12 ${!isCustomRating && rating === "Engañoso"
                      ? 'ring-2 ring-orange-300 ring-offset-2'
                      : ''}`}
                    style={{
                      backgroundColor: !isCustomRating && rating === "Engañoso" ? colorMap["Engañoso"] : undefined,
                      color: !isCustomRating && rating === "Engañoso" ? "#FFFFFF" : undefined
                    }}
                  >
                    <span className="mr-2">⚠</span> Engañoso
                  </Button>

                  {/* Verdadero Button */}
                  <Button
                    type="button"
                    variant="secondary-outline"
                    size="lg"
                    onClick={() => {
                      setRating("Verdadero");
                      setIsCustomRating(false);
                    }}
                    className={`h-12 ${!isCustomRating && rating === "Verdadero"
                      ? 'ring-2 ring-green-300 ring-offset-2'
                      : ''}`}
                    style={{
                      backgroundColor: !isCustomRating && rating === "Verdadero" ? colorMap["Verdadero"] : undefined,
                      color: !isCustomRating && rating === "Verdadero" ? "#000000" : undefined
                    }}
                  >
                    <span className="mr-2">✓</span> Verdadero
                  </Button>

                  {/* Insostenible Button */}
                  <Button
                    type="button"
                    variant="secondary-outline"
                    size="lg"
                    onClick={() => {
                      setRating("Insostenible");
                      setIsCustomRating(false);
                    }}
                    className={`h-12 ${!isCustomRating && rating === "Insostenible"
                      ? 'ring-2 ring-orange-300 ring-offset-2'
                      : ''}`}
                    style={{
                      backgroundColor: !isCustomRating && rating === "Insostenible" ? colorMap["Insostenible"] : undefined,
                      color: !isCustomRating && rating === "Insostenible" ? "#FFFFFF" : undefined
                    }}
                  >
                    <span className="mr-2">⚠</span> Insostenible
                  </Button>
                </div>

                {/* Custom Rating Option */}
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => setIsCustomRating(true)}
                  className={`w-full mt-2 h-12 ${isCustomRating
                    ? 'ring-2 ring-blue-300 ring-offset-2 bg-blue-50'
                    : ''}`}
                >
                  <span className="mr-2">✎</span> Personalizar calificación
                </Button>

                {/* Custom Rating Settings */}
                {isCustomRating && (
                  <div className="mt-3 space-y-3 p-4 border border-gray-200 rounded-md bg-gray-50">
                    <div>
                      <Label htmlFor="custom-rating" className="text-sm font-medium">Texto personalizado</Label>
                      <Input
                        id="custom-rating"
                        placeholder="Ingresar etiqueta de la calificación"
                        value={customRating}
                        onChange={(e) => setCustomRating(e.target.value)}
                        maxLength={20}
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="custom-color" className="text-sm font-medium">Color</Label>
                      <Input
                        id="custom-color"
                        type="color"
                        value={customColor}
                        onChange={(e) => setCustomColor(e.target.value)}
                        className="h-10 w-full cursor-pointer mt-1"
                      />
                      <p className="text-xs text-gray-500 mt-1 ml-1">
                        Hacer clic en la barra para ajustar el color
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column (2/3): Image Upload and Download */}
            <div className="md:col-span-2 space-y-6">
              {/* Image Upload */}
              <div className="space-y-3">
                <Label className="text-base font-bold">Subir imagen</Label>

                {errorMessage && (
                  <Alert variant="destructive" className="mb-3">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{errorMessage}</AlertDescription>
                  </Alert>
                )}

                <div
                  className={`border-2 border-dashed rounded-lg p-6 text-center transition-all h-full ${isProcessing
                    ? "bg-gray-50 cursor-wait"
                    : "cursor-pointer hover:bg-blue-50 hover:border-blue-300"
                    }`}
                  onClick={!isProcessing ? handleUploadClick : undefined}
                  onDrop={!isProcessing ? handleDrop : undefined}
                  onDragOver={handleDragOver}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                    disabled={isProcessing}
                  />

                  {!image ? (
                    <div className="flex flex-col items-center justify-center py-4">
                      <Upload className="w-10 h-10 text-gray-400 mb-2" />
                      <p className="text-base font-medium text-gray-700">
                        Arrastrar y soltar la imagen aquí
                      </p>
                      <p className="mt-1 text-sm text-gray-500">
                        o <span className="text-blue-500">clic para buscar</span> la imagen en tu dispositivo
                      </p>
                    </div>
                  ) : (
                    <div className="relative">
                      {isProcessing ? (
                        <div className="absolute inset-0 bg-white bg-opacity-70 flex items-center justify-center z-10">
                          <div className="flex flex-col items-center">
                            <div className="w-8 h-8 border-4 border-t-blue-500 border-b-blue-500 border-l-blue-300 border-r-blue-300 rounded-full animate-spin"></div>
                            <p className="mt-2 text-sm text-gray-600">Procesando imagen...</p>
                          </div>
                        </div>
                      ) : null}
                      <img
                        src={watermarkedImage || image}
                        alt="Vista previa de la imagen con etiqueta"
                        className="max-h-80 mx-auto rounded-lg shadow-sm"
                      />
                      <canvas ref={canvasRef} className="hidden" />

                      {!isProcessing && (
                        <div className="absolute top-2 right-2">
                          <Button
                            variant="destructive"
                            size="sm"
                            className="rounded-full w-8 h-8 p-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleReset();
                            }}
                            aria-label="Eliminar imagen"
                          >
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <p className="text-xs text-gray-500 text-center">
                  La etiqueta se aplica automática al subir la imagen
                </p>
              </div>
              <div className="flex gap-8">
                {/* Watermark Scale Slider - takes up half width */}
                <div className="flex-1 space-y-1">
                  <Label htmlFor="watermark-scale" className="text-base font-bold">Tamaño de la etiqueta</Label>
                  <div className="pt-2 px-1">
                    <div className="flex items-center gap-4">
                      <ZoomIn size={18} className="text-gray-400" />
                      <Slider
                        id="watermark-scale"
                        min={20}
                        max={300}
                        step={10}
                        value={[watermarkScale]}
                        onValueChange={(values) => setWatermarkScale(values[0])}
                        className="flex-1"
                      />
                      <span className="text-sm font-medium min-w-12 text-right">{formatScale(watermarkScale)}</span>
                    </div>
                  </div>
                </div>

                {/* Watermark Position Y Slider - full width */}
                <div className="flex-1 space-y-1">
                  <Label htmlFor="watermark-position" className="text-base font-bold">Posición vertical</Label>
                  <div className="pt-2 px-1">
                    <div className="flex items-center gap-4">
                      <MoveVertical size={18} className="text-gray-400" />
                      <Slider
                        id="watermark-position"
                        min={0}
                        max={100}
                        step={5}
                        value={[watermarkPositionY]}
                        onValueChange={(values) => setWatermarkPositionY(values[0])}
                        className="flex-1"
                      />
                      <span className="text-sm font-medium min-w-12 text-right">
                        {watermarkPositionY === 0 ? 'Arriba' : 
                        watermarkPositionY === 50 ? 'Centro' : 
                        watermarkPositionY === 100 ? 'Abajo' : 
                        `${watermarkPositionY}%`}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Resolution Selector - takes up half width */}
                <div className="flex-1 space-y-2">
                  <Label htmlFor="resolution" className="text-base font-bold">Resolución de salida</Label>
                  <Select value={outputResolution} onValueChange={setOutputResolution}>
                    <SelectTrigger id="resolution" className="w-full">
                      <SelectValue placeholder="Seleccionar resolución" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="original">Original</SelectItem>
                      <SelectItem value="article">Artículo (1280 × 720)</SelectItem>
                      <SelectItem value="fullhd">Full HD (1920 × 1080)</SelectItem>
                      <SelectItem value="square">Cuadrado (1080 × 1080)</SelectItem>
                      <SelectItem value="custom">Personalizado</SelectItem>
                    </SelectContent>
                  </Select>

                  {outputResolution === "custom" && (
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <div>
                        <Label htmlFor="customWidth" className="text-sm">Ancho (px)</Label>
                        <Input
                          id="customWidth"
                          type="number"
                          value={customWidth}
                          onChange={(e) => setCustomWidth(Number(e.target.value))}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="customHeight" className="text-sm">Alto (px)</Label>
                        <Input
                          id="customHeight"
                          type="number"
                          value={customHeight}
                          onChange={(e) => setCustomHeight(Number(e.target.value))}
                          className="mt-1"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Download Button */}
              {watermarkedImage && (
                <div>
                  <Button
                    className="w-full flex items-center justify-center gap-2 py-6 text-base"
                    onClick={handleDownload}
                    size="lg"
                  >
                    <Download size={18} />
                    Descargar imagen
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;