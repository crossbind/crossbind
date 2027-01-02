#pragma once

#include <stdexcept>
#include <string>
#include <vector>
#include <cpl_error.h>
#include <gdal_priv.h>

class Grid {
public:
    // How many pixels differ from the formula the file was made from.
    static std::string read(const std::string& path) {
        GDALAllRegister();
        CPLErrorReset();
        GDALDatasetUniquePtr dataset(GDALDataset::Open(path.c_str(), GDAL_OF_RASTER | GDAL_OF_VERBOSE_ERROR));
        if (!dataset) throw std::runtime_error(CPLGetLastErrorMsg());
        const int width = dataset->GetRasterXSize(), height = dataset->GetRasterYSize();
        std::vector<int> pixels(static_cast<size_t>(width) * height);
        if (dataset->GetRasterBand(1)->RasterIO(GF_Read, 0, 0, width, height, pixels.data(), width, height, GDT_Int32, 0, 0) != CE_None)
            throw std::runtime_error(CPLGetLastErrorMsg());
        int wrong = 0;
        for (int row = 0; row < height; ++row)
            for (int column = 0; column < width; ++column) wrong += pixels[row * width + column] != (row * 7 + column * 3) % 251;
        return CPLSPrintf("%s %dx%d, %d wrong", dataset->GetDriverName(), width, height, wrong);
    }
};
